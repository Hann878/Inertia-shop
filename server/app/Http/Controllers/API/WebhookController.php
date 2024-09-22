<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Models\Order;
use Illuminate\Http\Request;

class WebhookController extends Controller
{
    //
    public function midtrans(Request $request)
    {
        $serverKey = env('SANDBOX_MIDTRANS_SERVER_KEY');
        $statusCode = $request['status_code'];
        $signatureKey = $request['signature_key'];
        $orderId = $request['order_id'];
        $grossAmount = $request['gross_amount'];
        $transaction = $request['transaction_status'];
        $fraud = $request['fraud_status'];

        $mySignatureKey = hash('sha512', $orderId . $statusCode . $grossAmount . $serverKey);

        if ($signatureKey != $mySignatureKey) {
            return $this->sendError('Signature key is invalid', [], 400);
        }

        $order = Order::where('order_code', $orderId)->first();
        $invoice = Invoice::where('order_id', $order->id)->first();

        if (!$order) {
            return $this->sendError('Order is not found', [], 404);
        }

        if (!$invoice) {
            return $this->sendError('Invoice is not found', [], 404);
        }

        if ($invoice->status != '1') {
            return $this->sendError('Invoice cannot be processed twice', [], 400);
        }

        $invoice_status = $invoice->status;
        if ($transaction == 'capture') {
            if ($type == 'credit_card') {
                if ($fraud == 'challenge') {
                    $invoice_status = '1';
                } else {
                    $invoice_status = '2';
                }
            }
        } else if ($transaction == 'settlement') {
            $invoice_status = '2';
        } else if ($transaction == 'pending') {
            $invoice_status = '1';
        } else if ($transaction == 'deny') {
            $invoice_status = '4';
            $order->fill(['status' => '6']);
        } else if ($transaction == 'expire') {
            $invoice_status = '3';
            $order->fill(['status' => '6']);
        } else if ($transaction == 'cancel') {
            $invoice_status = '4';
            $order->fill(['status' => '6']);
        }

        if ($invoice_status == '2') {
            $order->fill(['status' => '2']);
        }
        $order->save();

        $invoice->fill([
            'status' => $invoice_status,
            'paid_at' => time(),
            'raw_response' => json_encode($request->all())
        ]);
        $invoice->save();

        return $this->sendResponse([], 'Success');
    }
}
