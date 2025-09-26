<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use App\Models\Product;
class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Category::all();
    }
    public function new($categoryId) {

        $products = Product::with('category')->where('category_id', $categoryId)->orderBy ('id', 'desc')->take(4)->get();
        foreach ($products as $product) {
                if ($product->reviews()->exists()) {
                    $product['review'] = $product->reviews()->avg('rating');
        }
    }
        return $products;
    }
    public function topSelling($id, Request $request) {
        $page = $request->query('page', 1); // Lấy trang từ request, mặc định là trang 1
        $perPage = 3; // Số lượng sản phẩm trên mỗi trang

        // Tính chỉ số bắt đầu và kết thúc của danh sách sản phẩm dựa vào trang hiện tại
        $startIndex = ($page - 1) * $perPage;

        // Lấy danh sách sản phẩm theo category và sắp xếp theo số lượng đơn hàng giảm dần
        $products = Product::with('category')
            ->where('category_id', $id)
            ->get();

        // Tính toán số lượng đánh giá trung bình và số lượng đơn hàng cho từng sản phẩm
        foreach ($products as $product) {
            if ($product->reviews()->exists()) {
                $product['review'] = $product->reviews()->avg('rating');
            } else {
                $product['review'] = 0; // Nếu không có đánh giá, review sẽ là 0
            }

            if ($product->stocks()->exists()) {
                $num_orders = 0;
                $stocks = $product->stocks()->get();
                foreach ($stocks as $stock) {
                    $num_orders += $stock->orders()->count();
                }
                $product['num_orders'] = $num_orders;
            } else {
                $product['num_orders'] = 0; // Nếu không có hàng trong kho, num_orders sẽ là 0
            }
        }

        // Sắp xếp sản phẩm theo số lượng đơn hàng giảm dần và lấy ra các sản phẩm trong phạm vi của trang hiện tại
        $sortedProducts = $products->sortByDesc('num_orders')->values()->slice($startIndex, $perPage)->all();

        return response()->json($sortedProducts);
    }







    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
{
    // Xác thực dữ liệu đầu vào
    $validatedData = $request->validate([
        'name' => 'required|string|max:255',
    ]);

    // Tạo danh mục mới
    $category = Category::create([
        'name' => $validatedData['name'],
    ]);

    // Trả về phản hồi thành công với danh mục mới
    return response()->json($category, 201); // 201: Created
}

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Category $category)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Category $category)
    {
        //
    }

    /**
* Update the specified resource in storage.
     */
    public function update(Request $request, Category $category)
{
    // Xác thực dữ liệu đầu vào
    $validatedData = $request->validate([
        'name' => 'required|string|max:255',
    ]);

    // Cập nhật danh mục với dữ liệu đã xác thực
    $category->update($validatedData);

    // Trả về phản hồi thành công với danh mục đã cập nhật
    return response()->json($category, 200); // 200: OK
}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Category $category)
{
    // Xóa danh mục
    $category->delete();

    // Trả về phản hồi thành công
    return response()->json(['message' => 'Danh mục đã được xóa thành công.'], 200); // 200: OK
}
}