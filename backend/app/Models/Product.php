<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory; // Enable factory usage

    protected $fillable = [
        'user_id', 'category_id', 'photo', 'brand', 'name', 'description', 'details', 'price',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function stocks()
    {
        return $this->hasMany(Stock::class);
    }
}
