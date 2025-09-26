<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('vnpay', function (Blueprint $table) {
            $table->id();
            $table->decimal('amount', 15, 2);
            $table->string('bank_code');
            $table->string('bank_tran_no'); 
            $table->string('card_type');
            $table->string('order_info');
            $table->string('pay_date');
            $table->string('response_code');
            $table->string('tmn_code');
            $table->string('transaction_no');
            $table->string('transaction_status');
            $table->string('txn_ref');
            $table->timestamps();
        });
    }
    

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('vnpay');
    }
};
