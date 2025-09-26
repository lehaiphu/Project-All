<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Pay; // Giả sử bạn có một model Pay

class VNPayController extends Controller
{
    public function handleVNPayReturn(Request $request)
    {
        // Lấy thông tin từ query parameters của URL do VNPay gửi về
        $data_vnpay = [
            'vnp_Amount' => $request->get('vnp_Amount'),
            'vnp_BankCode' => $request->get('vnp_BankCode'),
            'vnp_BankTranNo' => $request->get('vnp_BankTranNo'),
            'vnp_CardType' => $request->get('vnp_CardType'),
            'vnp_OrderInfo' => $request->get('vnp_OrderInfo'),
            'vnp_PayDate' => $request->get('vnp_PayDate'),
            'vnp_ResponseCode' => $request->get('vnp_ResponseCode'),
            'vnp_TmnCode' => $request->get('vnp_TmnCode'),
            'vnp_TransactionNo' => $request->get('vnp_TransactionNo'),
            'vnp_TransactionStatus' => $request->get('vnp_TransactionStatus'),
            'vnp_TxnRef' => $request->get('vnp_TxnRef'),
            'vnp_SecureHash' => $request->get('vnp_SecureHash')
        ];

        // Lưu dữ liệu vào cơ sở dữ liệu (ví dụ: lưu thông tin thanh toán)
        $result = Pay::create($data_vnpay); // Giả sử bạn có model Pay để lưu thông tin này

        if ($result) {
            return response()->json(['message' => 'Thanh toán thành công'], 200);
        } else {
            return response()->json(['message' => 'Lưu thông tin thanh toán thất bại'], 500);
        }
    }
}
