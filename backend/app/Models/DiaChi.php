<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class DiaChi extends Model
{
    use HasFactory;

    // Đặt tên bảng (nếu không theo quy tắc mặc định)
    protected $table = 'diachi';

    // Các trường có thể được gán giá trị hàng loạt
    protected $fillable = [
        'firstname',
        'lastname',
        'address',
        'city',
        'country',
        'zip',
        'telephone',
    ];

    // Nếu bạn muốn tự động quản lý timestamp
    public $timestamps = true;
}
