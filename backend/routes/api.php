<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;
use App\Http\Controllers\PayController;
use App\Http\Controllers\VNPayController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\UserAddressController;
use App\Http\Controllers\DiaChiController;
use App\Http\Controllers\ProductEditController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\RevenueController;


/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});
Route::middleware('auth:api')->get('/user', function (Request $request) {
    return $request->user();
});

//Product
Route::get('/products', 'App\Http\Controllers\ProductController@index');
Route::get('/products/{id}', 'App\Http\Controllers\ProductController@show');
Route::get('/products/hot-deal', 'App\Http\Controllers\ProductDealsController@hotDeals');
Route::post('/products', 'App\Http\Controllers\ProductController@store');
Route::delete('/products/{id}', 'App\Http\Controllers\ProductController@destroy');
Route::post('/product/orders', 'App\Http\Controllers\ProductOrdersController@store');
Route::get('/product/categories', 'App\Http\Controllers\CategoryController@index');
Route::get('/product/categories/{id}/top-selling', 'App\Http\Controllers\CategoryController@topSelling');
Route::get('/products/searchdsfsfdsfdsfsdf', 'App\Http\Controllers\SearchController@searchByName');

Route::post('/stripe', 'App\Http\Controllers\ProductOrdersController@stripePost');

//Account
Route::get('/dashboard', 'App\Http\Controllers\DashboardController@index');
Route::get('/auth', 'App\Http\Controllers\UserController@getAuthenticatedUser');
Route::post('/register', 'App\Http\Controllers\UserController@register');
Route::post('/login', [UserController::class, 'login']);


//Product
Route::get('/product/categories/{id}/new', 'App\Http\Controllers\CategoryController@new');
Route::get('/product/categories', 'App\Http\Controllers\CategoryController@index');
Route::get('/product/categories/{id}/top-selling', 'App\Http\Controllers\CategoryController@topSelling');
Route::get('/product/categories/{id}/new', 'App\Http\Controllers\CategoryController@new');

// Route::get('/products/search', [ProductController::class, 'search']);

// Route::get('/products/search', [ProductController::class, 'search']);

// Route::get('/product/cart-list/count', 'App\Http\Controllers\ProductShoppingCartController@cartCount');
// Route::get('/product/cart-list/', 'App\Http\Controllers\ProductShoppingCartController@index');
Route::post('/product/cart-list', 'App\Http\Controllers\ProductShoppingCartController@store');
Route::get('/product/wishlist/count', 'App\Http\Controllers\ProductWishlistController@count');
Route::get('/product/wishlist', 'App\Http\Controllers\ProductWishlistController@index');
Route::post('/product/wishlist', 'App\Http\Controllers\ProductWishlistController@store');
Route::delete('/product/wishlist/{id}', 'App\Http\Controllers\ProductWishlistController@destroy');
Route::get('/product/stocks/{id}', 'App\Http\Controllers\Stocks@show');
Route::post('/newsletter', 'App\Http\Controllers\NewsLetterController@store');
Route::get('/product/categories', 'App\Http\Controllers\CategoryController@index');
Route::get('/product/categories','App\Http\Controllers\CategoryController@index');
Route::get('/product/categories/{id}/top-selling','App\Http\Controllers\CategoryController@topSelling');
Route::get('/product/categories/{id}/new', 'App\Http\Controllers\ProductCategoriesController@new');

//Product Wishlist
Route::get('/product/wishlist/count', 'App\Http\Controllers\ProductWishlistController@count');
Route::get('/product/wishlist', 'App\Http\Controllers\ProductWishlistController@index');
Route::post('/product/wishlist', 'App\Http\Controllers\ProductWishlistController@store');
Route::delete('/product/wishlist/{id}', 'App\Http\Controllers\ProductWishlistController@destroy');

// Product Shopping Cart
Route::get('/product/cart-list/count', 'App\Http\Controllers\ProductShoppingCartController@cartCount');
Route::get('/product/cart-list/', 'App\Http\Controllers\ProductShoppingCartController@index');
Route::post('/product/cart-list', 'App\Http\Controllers\ProductShoppingCartController@store');
Route::post('/product/cart-list/guest', 'App\Http\Controllers\ProductShoppingCartController@guestCart');
Route::put('/product/cart-list/{id}', 'App\Http\Controllers\ProductShoppingCartController@update');
Route::delete('/product/cart-list/{id}', 'App\Http\Controllers\ProductShoppingCartController@destroy');
// Product Stocks
Route::get('/product/stocks/{id}', 'App\Http\Controllers\StockController@show');
// Newsletter
Route::post('/newsletter', 'App\Http\Controllers\NewsLetterController@store');


//Thanh Toán
Route::post('/vnpayment', 'App\Http\Controllers\PayController@vnpayment');
Route::post('/vnpayment',[PayController::class,'vnpayment']);
Route::post('/vnpayment', [PayController::class, 'vnpayment'])->name('vnpay');
Route::post('/vnpayment', [PayController::class, 'vnpayment']);
Route::post('/vnpayment/callback', [PayController::class, 'callback']);
Route::match(['get', 'post'], '/vnpay/callback', [PayController::class, 'callback']);
Route::match(['get', 'post'], '/vnpayment/callback', [PayController::class, 'callback']);
//
Route::post('/vnpay-return', 'App\Http\Controllers\VNPayController@handleVNPayReturn');
Route::get('/vnpay-return', [VNPayController::class, 'handleVNPayReturn']);

//Contact
Route::post('/contacts', [ContactController::class, 'store']);

//Đánh giá 
Route::post('/products/{productId}/reviews', [ReviewController::class, 'store'])->name('reviews.store');



Route::get('/user/default-address', 'App\Http\Controllers\UserAddressController@show');
Route::post('/user/create-user-address', 'App\Http\Controllers\UserAddressController@createUser');
Route::post('/user/address', 'App\Http\Controllers\UserAddressController@store');

//Address


Route::post('/diachi', [DiaChiController::class, 'store']);

///Edit Product
Route::patch('/products/{id}', [ProductController::class, 'update']);

Route::post('/products/{id}', 'App\Http\Controllers\ProductController@update');
//
// routes/api.php

///AdminProduct

Route::middleware('auth:api')->group(function () {
Route::post('/product/update/{id}', [ProductEditController::class, 'updateProduct']);
});
Route::put('/products/{id}', [ProductEditController::class, 'updateProduct']);
Route::delete('/product/{id}', [ProductEditController::class, 'deleteProduct']);
Route::post('/products', [ProductEditController::class, 'createProduct']);


//useradmin
Route::get('/users', [UserController::class, 'index']);
//admin
Route::get('/vnpayment/orders', [PayController::class, 'getOrders']);
//AdminCategory
Route::post('/categories', [CategoryController::class, 'create']);
Route::put('product/categories/{category}', [CategoryController::class, 'update']);
Route::delete('product/categories/{category}', [CategoryController::class, 'destroy']);

///AdminThongKe

Route::get('revenue/total', [RevenueController::class, 'getTotalRevenue']);

