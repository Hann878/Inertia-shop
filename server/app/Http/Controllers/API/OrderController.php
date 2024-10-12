<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    //
    public function index(Request $request)
    {
        try {
            $orderQuery = Order::query();

            $orderQuery->when($request->from_date, function ($query) use ($request) {
                return $query->whereDate('created_at', '>=', $request->from_date);
            });

            $orderQuery->when($request->to_date, function ($query) use ($request) {
                return $query->whereDate('created_at', '<=', $request->to_date);
            });

            $orderQuery->when($request->status, function ($query) use ($request) {
                return $query->where('status', $request->status);
            });

            $orders = $orderQuery->with(['invoice', 'orderItems'])->where('user_id', auth()->user()->id)->paginate(2);

            return $this->sendResponse($orders, 'Orders retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function show($order_code)
    {
        try {
            $order = Order::with(['orderItems', 'invoice', 'user', 'user.detail'])->where('order_code', $order_code)->first();

            if (!$order) {
                return $this->sendError('Order not found', [], 404);
            }

            return $this->sendResponse($order, 'Order retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }
}
