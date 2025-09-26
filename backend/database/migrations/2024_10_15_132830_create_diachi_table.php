<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateDiachiTable extends Migration
{
    public function up()
    {
        Schema::create('diachi', function (Blueprint $table) {
            $table->id(); // Tạo trường ID
            $table->string('firstname'); // Tạo trường firstname
            $table->string('lastname'); // Tạo trường lastname
            $table->string('address'); // Tạo trường address
            $table->string('city'); // Tạo trường city
            $table->string('country'); // Tạo trường country
            $table->string('zip'); // Tạo trường zip
            $table->string('telephone'); // Tạo trường telephone
            $table->timestamps(); // Tạo trường created_at và updated_at
        });
    }

    public function down()
    {
        Schema::dropIfExists('diachi'); // Xóa bảng nếu có
    }
}
