<?php

namespace App\Http\Controllers;

use App\Models\Stock;
use App\Models\Product;
use App\Models\Category;
use Illuminate\Http\Request;
use App\Http\Requests\StoreProduct;
use Tymon\JWTAuth\Facades\JWTAuth;
use Illuminate\Support\Facades\Validator;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Product::with('category', 'stocks')->paginate(5);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
        $product = Product::with('category', 'stocks')->findOrFail($id);
        
        if ($product->reviews()->exists()) {
            $product['review'] = $product->reviews()->avg('rating');
            $product['num_reviews'] = $product->reviews()->count();
        }
        
        return $product;
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        if ($user = JWTAuth::parseToken()->authenticate()) {
            // Validate the request
            $validator = Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'description' => 'required|string',
                'price' => 'required|numeric',
                'category_id' => 'required|exists:categories,id',
                'brand' => 'required|string', // Đã bỏ max:100
                'details' => 'nullable|string',
                'size' => 'required|string|max:50',
                'color' => 'required|string|max:50',
                'quantity' => 'required|integer|min:1',
                'photos.*' => 'image|mimes:jpeg,png,jpg,gif|max:2048',
            ]);
    
            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 422);
            }
    
            // Process images
            $data = [];
            if ($request->hasFile('photos')) {
                foreach ($request->file('photos') as $photo) {
                    $name = time() . '_' . $photo->getClientOriginalName();
                    $photo->move('img', $name);
                    $data[] = $name;
                }
            }
    
            // Create product
            $product = Product::create([
                'user_id' => $user->id, // Fixed key name
                'category_id' => $request->category_id,
                'photo' => json_encode($data),
                'brand' => $request->brand, // Không giới hạn ký tự
                'name' => $request->name,
                'description' => $request->description,
                'details' => $request->details,
                'price' => $request->price,
            ]);
    
            // Create stock
            Stock::create([
                'product_id' => $product->id,
                'size' => $request->size,
                'color' => $request->color,
                'quantity' => $request->quantity,
            ]);
    
            return response()->json(['message' => 'Product created successfully!'], 201);
        }
        
        return response()->json(['error' => 'Unauthorized'], 401);
    }
    
    public function update(Request $request, $id)
    {
        if ($user = JWTAuth::parseToken()->authenticate()) {
            $product = Product::findOrFail($id);
    
            // Validate the request
            $validator = Validator::make($request->all(), [
                'name' => 'sometimes|required|string|max:255',
                'description' => 'sometimes|required|string',
                'price' => 'sometimes|required|numeric',
                'category_id' => 'sometimes|required|exists:categories,id',
                'brand' => 'sometimes|required|string', // Đã bỏ max:100
                'details' => 'sometimes|nullable|string',
                'size' => 'sometimes|required|string|max:50',
                'color' => 'sometimes|required|string|max:50',
                'quantity' => 'sometimes|required|integer|min:1',
                'photos.*' => 'sometimes|image|mimes:jpeg,png,jpg,gif|max:2048',
            ]);
    
            if ($validator->fails()) {
                return response()->json(['errors' => $validator->errors()], 422);
            }
    
            // Update product
            $product->update($request->only('name', 'description', 'price', 'category_id', 'brand', 'details'));
    
            // Update stock
            $stock = Stock::where('product_id', $product->id)->first();
            if ($stock) {
                $stock->update($request->only('size', 'color', 'quantity'));
            }
    
            return response()->json(['message' => 'Product updated successfully!'], 200);
        }
    
        return response()->json(['error' => 'Unauthorized'], 401);
    }
    public function search(Request $request)
{
    // Xác thực đầu vào tìm kiếm
    $validator = Validator::make($request->all(), [
        'name' => 'nullable|string|max:255',
        'category_id' => 'nullable|exists:categories,id',
        'brand' => 'nullable|string|max:100',
        'min_price' => 'nullable|numeric',
        'max_price' => 'nullable|numeric',
    ]);

    if ($validator->fails()) {
        return response()->json(['errors' => $validator->errors()], 422);
    }

    // Xây dựng câu truy vấn với mối quan hệ category và stocks
    $query = Product::with('category', 'stocks');

    // Áp dụng các bộ lọc nếu có
    if ($request->filled('name')) {
        $query->where('name', 'like', '%' . $request->name . '%');
    }

    if ($request->filled('category_id')) {
        $query->where('category_id', $request->category_id);
    }

    if ($request->filled('brand')) {
        $query->where('brand', 'like', '%' . $request->brand . '%');
    }

    if ($request->filled('min_price')) {
        $query->where('price', '>=', $request->min_price);
    }

    if ($request->filled('max_price')) {
        $query->where('price', '<=', $request->max_price);
    }

    // Nếu không có điều kiện nào được chọn, trả về tất cả sản phẩm
    $products = $query->paginate(5);

    return response()->json($products);
}
}