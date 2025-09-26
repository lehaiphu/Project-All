<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\Vnpay; // Model cho bảng vnpay
use Carbon\Carbon;
class PayController extends Controller
{
    // Phương thức để xử lý thanh toán VNPay
    public function vnpayment(Request $request)    
    {
        $vnp_Url = "https://sandbox.vnpayment.vn/paymentv2/vpcpay.html";
        $vnp_Returnurl = "http://127.0.0.1:8000/api/vnpayment/callback";
        $vnp_TmnCode = "4IS06OVN"; // Mã website tại VNPAY 
        $vnp_HashSecret = "QDNCOTXLJBUDAJEIOZWSAUMMCGAMFWFL"; // Chuỗi bí mật

        // Mã đơn hàng ngẫu nhiên
        $vnp_TxnRef = rand(100000, 999999); 
        $vnp_OrderInfo = "Thanh Toán Đơn Hàng #" . $vnp_TxnRef;
        $vnp_OrderType = "billpayment";
        $vnp_Amount = $request->amount * 100; // Số tiền từ request
        $vnp_Locale = "vn";
        $vnp_BankCode = $request->bankCode ?? 'NCB'; 
        $vnp_IpAddr = $_SERVER['REMOTE_ADDR'];

        $inputData = [
            "vnp_Version" => "2.1.0",
            "vnp_TmnCode" => $vnp_TmnCode,
            "vnp_Amount" => $vnp_Amount,
            "vnp_Command" => "pay",
            "vnp_CreateDate" => date('YmdHis'),
            "vnp_CurrCode" => "VND",
            "vnp_IpAddr" => $vnp_IpAddr,
            "vnp_Locale" => $vnp_Locale,
            "vnp_OrderInfo" => $vnp_OrderInfo,
            "vnp_OrderType" => $vnp_OrderType,
            "vnp_ReturnUrl" => $vnp_Returnurl,
            "vnp_TxnRef" => $vnp_TxnRef,
        ];

        if (!empty($vnp_BankCode)) {
            $inputData['vnp_BankCode'] = $vnp_BankCode;
        }

        ksort($inputData);
        $hashdata = http_build_query($inputData);
        $vnpSecureHash = hash_hmac('sha512', $hashdata, $vnp_HashSecret);
        $vnp_Url .= "?" . $hashdata . '&vnp_SecureHash=' . $vnpSecureHash;

        return response()->json([
            'code' => '00',
            'message' => 'Success',
            'paymentUrl' => $vnp_Url
        ]);
    }
    public function getOrders(Request $request)
    {
        // Lấy danh sách đơn hàng từ bảng vnpay
        $orders = Vnpay::paginate(10); // Bạn có thể thêm phân trang nếu cần

        // Trả về danh sách đơn hàng
        return response()->json($orders);
    }
    // Phương thức callback để xử lý kết quả thanh toán
    public function callback(Request $request)
    {
        $vnp_SecureHash = $request->input('vnp_SecureHash');
        $secureHash = hash_hmac('sha512', http_build_query($request->except('vnp_SecureHash')), 'QDNCOTXLJBUDAJEIOZWSAUMMCGAMFWFL');
    
        if ($vnp_SecureHash === $secureHash) {
            $payDate = Carbon::createFromFormat('YmdHis', $request->input('vnp_PayDate'))->format('Y-m-d H:i:s');
            Vnpay::create([
                'amount' => $request->input('vnp_Amount') / 100,
                'bank_code' => $request->input('vnp_BankCode'),
                'bank_tran_no' => $request->input('vnp_BankTranNo'),
                'card_type' => $request->input('vnp_CardType'),
                'order_info' => $request->input('vnp_OrderInfo'),
                'pay_date' => $payDate,
                'response_code' => $request->input('vnp_ResponseCode'),
                'tmn_code' => $request->input('vnp_TmnCode'),
                'transaction_no' => $request->input('vnp_TransactionNo'),
                'transaction_status' => $request->input('vnp_TransactionStatus'),
                'txn_ref' => $request->input('vnp_TxnRef'),
            ]);
    
            // Sau khi lưu dữ liệu thành công, chuyển hướng đến trang cảm ơn
            return redirect('http://localhost:3000/thank');
        } else {
            return response()->json(['message' => 'Mã bảo mật không hợp lệ'], 403);
        }
    }
    
}    