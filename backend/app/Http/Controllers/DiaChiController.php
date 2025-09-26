<?php

namespace App\Http\Controllers;

use App\Models\DiaChi; // Đảm bảo bạn đã sử dụng model DiaChi
use Illuminate\Http\Request;

class DiaChiController extends Controller
{
    public function store(Request $request)
    {

        $data = $request->validate([
            'firstname' => 'required|string',
            'lastname' => 'required|string',
            'address' => 'required|string',
            'city' => 'required|string',
            'country' => 'required|string',
            'zip' => 'required|string',
            'telephone' => 'required|string',
        ]);

        DiaChi::create($data);

        // Tạo file CSV
        $filePath = storage_path('app/DiaChi.csv');
        $file = fopen($filePath, 'a');
        fputcsv($file, array_values($data));
        fclose($file);

        return response()->json(['message' => 'Địa chỉ đã được lưu.']);
    }
}
