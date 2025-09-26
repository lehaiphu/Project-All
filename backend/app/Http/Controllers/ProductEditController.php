<?php
// app/Http/Controllers/ProductEditController.php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Stock;
use Illuminate\Http\Request;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Validator;

class ProductEditController extends Controller
{
    /**
     * Create a new product.
     */
    public function createProduct(Request $request)
    {
        // Lấy token từ header
        $token = $request->header('Authorization');

        // Kiểm tra token
        if (!$token || $token === 'null') {
            return response()->json(['error' => 'Token is required'], 401);
        }

        // Kiểm tra xác thực người dùng
        if ($user = JWTAuth::parseToken()->authenticate()) {
            // Xác thực dữ liệu đầu vào
            $validator = Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'description' => 'required|string',
                'price' => 'required|numeric',
                'category_id' => 'required|exists:categories,id',
                'brand' => 'required|string',
                'details' => 'nullable|string',
                'size' => 'required|string|max:50',
                'color' => 'required|string|max:50',
                'quantity' => 'required|integer|min:1',
                'photos.*' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
            ]);

            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 422);
            }

            // Tạo sản phẩm mới
            $product = new Product();
            $product->name = $request->name;
            $product->description = $request->description;
            $product->price = $request->price;
            $product->category_id = $request->category_id;
            $product->brand = $request->brand;
            $product->details = $request->details;
            $product->user_id = $user->id; // Gán user_id từ người dùng đang xác thực

            // Xử lý hình ảnh
            if ($request->hasFile('photos')) {
                $data = [];
                foreach ($request->file('photos') as $photo) {
                    // Chỉ lấy tên gốc của file mà không thêm thời gian
                    $name = $photo->getClientOriginalName();
                    $photo->move('img', $name);
                    $data[] = $name;
                }
                $product->photo = json_encode($data);
            }

            // Lưu sản phẩm
            $product->save();

            // Tạo bản ghi kho (Stock) mới
            Stock::create([
                'product_id' => $product->id,
                'size' => $request->size,
                'color' => $request->color,
                'quantity' => $request->quantity,
            ]);

            return response()->json(['message' => 'Sản Phẩm Tạo Thành Công!'], 201);
        }

        return response()->json(['error' => 'Unauthorized'], 401);
    }

    /**
     * Update the specified product.
     */
    public function updateProduct(Request $request, $id)
    {
        // Lấy token từ header
        $token = $request->header('Authorization');

        // Kiểm tra token
        if (!$token || $token === 'null') {
            return response()->json(['error' => 'Token is required'], 401);
        }

        if ($user = JWTAuth::parseToken()->authenticate()) {
            // Tìm sản phẩm theo ID
            $product = Product::findOrFail($id);

            // Xác thực dữ liệu đầu vào
            $validator = Validator::make($request->all(), [
                'name' => 'sometimes|required|string|max:255',
                'description' => 'sometimes|required|string',
                'price' => 'sometimes|required|numeric',
                'category_id' => 'sometimes|required|exists:categories,id',
                'brand' => 'sometimes|required|string',
                'details' => 'sometimes|nullable|string',
                'size' => 'sometimes|required|string|max:50',
                'color' => 'sometimes|required|string|max:50',
                'quantity' => 'sometimes|required|integer|min:1',
                'photos.*' => 'sometimes|image|mimes:jpeg,png,jpg,gif|max:2048',
            ]);

            // Kiểm tra lỗi xác thực
            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 422);
            }

            // Cập nhật thông tin sản phẩm
            $product->update($request->only('name', 'description', 'price', 'category_id', 'brand', 'details'));

            // Xử lý hình ảnh nếu có
            if ($request->hasFile('photos')) {
                $data = [];
                foreach ($request->file('photos') as $photo) {
                    // Lưu tên gốc của file vào thư mục img
                    $name = $photo->getClientOriginalName();
                    $photo->move('img', $name);
                    $data[] = $name;
                }
                // Cập nhật hình ảnh mới
                $product->photo = json_encode($data);
            }

            // Cập nhật kho (Stock)
            $stock = Stock::where('product_id', $product->id)->first();
            if ($stock) {
                $stock->update($request->only('size', 'color', 'quantity'));
            } else {
                // Nếu không tìm thấy kho, tạo mới
                Stock::create([
                    'product_id' => $product->id,
                    'size' => $request->size,
                    'color' => $request->color,
                    'quantity' => $request->quantity,
                ]);
            }

            return response()->json(['message' => 'Sản Phẩm Cập Nhật Thành Công!'], 200);
        }

        return response()->json(['error' => 'Unauthorized'], 401);
    }

    /**
     * Delete the specified product.
     */
    public function deleteProduct($id)
    {
        // Lấy token từ header
        $token = request()->header('Authorization');

        // Kiểm tra token
        if (!$token || $token === 'null') {
            return response()->json(['error' => 'Token is required'], 401);
        }

        if ($user = JWTAuth::parseToken()->authenticate()) {
            $product = Product::findOrFail($id);
            
            // Xóa sản phẩm
            $product->delete();

            return response()->json(['message' => 'Sản Phẩm Xóa Thành Công!'], 200);
        }

        return response()->json(['error' => 'Unauthorized'], 401);
    }
}
