<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class OrderCrudController extends Controller
{
    //
    public function index(Request $request)
    {
        $orderQuery = Order::query();
        $orderQuery->when($request->search, function ($query, $search) {
            $query->where('order_code', 'LIKE', '%' . $search . '%')
                ->orWhere('status', 'LIKE', '%' . $search . '%');
        });

        $orders = $orderQuery->with('user')->paginate(5);
        return Inertia::render("Admin/Orders/Index", [
            'orders' => $orders
        ]);
    }


    public function edit($id)
    {
        $order = Order::with(['user', 'user.detail', 'orderItems', 'invoice'])->find($id);

        return Inertia::render('Admin/Orders/Edit', [
            'order' => $order
        ]);
    }

    public function checkExpiredPayment(Request $request, $invoiceId)
    {
        $invoice = Invoice::find($invoiceId);

        $currentTime = time();

        if ($currentTime <= $invoice->expired_at) {
            session()->flash('success', 'Redirecting to payment page...');
            return response()->json(['success' => true]);
        }

        $invoice->fill(['status' => '3']);
        $invoice->save();
        DB::table('orders')->where('id', $invoice->order_id)->update(['status' => '6']);

        return response()->json(['success' => false]);
    }

    public function update(Request $request, $id)
    {
        $request->validate([
            'resi_code' => 'nullable|max:20'
        ]);

        $order = Order::with(['orderItems', 'orderItems.product'])->find($id);

        $status = $request->status;

        DB::beginTransaction();

        try {
            //code...
            if ($status == '4' && $request->resi_code == null) {
                return redirect()->back()->withErrors(['resi_code' => 'Resi code is requried']);
            }

            if ($status == '4') {
                // reduced stock
                if (!$order->has_reduced_stock) {
                    foreach ($order->orderItems as $item) {
                        DB::table('products')->where('id', $item->product->id)->lockForUpdate()->decrement('stock', $item->qty);
                    }
                    $order->fill(['has_reduced_stock' => true]);
                }
            }

            $order->fill(['resi_code' => $request->resi_code, 'status' => $status]);
            $order->save();

            session()->flash('success', 'Order updated successfully');

            DB::commit();

            return redirect()->route('dashboard.orders.edit', $id);
        } catch (\Throwable $th) {
            DB::rollBack();

            return redirect()->route('dashboard.orders.edit', $id)->with('error', 'Failed to update order');
        }
    }
}
