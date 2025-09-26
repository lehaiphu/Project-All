<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;

class RevenueController extends Controller
{
    public function getTotalRevenue()
    {
        // Tính tổng doanh thu trong bảng 'vnpay'
        $totalRevenue = DB::table('vnpay')->sum('amount');
    
        return response()->json(['total' => $totalRevenue]);
    }
}
