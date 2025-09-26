<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

use Tymon\JWTAuth\Facades\JWTAuth;
use Tymon\JWTAuth\Facades\JWTFactory;
use Tymon\JWTAuth\Exceptions\JWTException;
use Tymon\JWTAuth\Contracts\JWTSubject;
use Tymon\JWTAuth\PayloadFactory;
use Tymon\JWTAuth\JWTManager as JWT;
use Tymon\JWTAuth\Exceptions\TokenExpiredException;
use Tymon\JWTAuth\Exceptions\TokenInvalidException;
use Illuminate\Http\Response;

class UserController extends Controller
{
    public function index(Request $request)
{
    // Xác thực quyền truy cập (nếu cần thiết)
    // Bạn có thể sử dụng middleware hoặc kiểm tra vai trò của người dùng ở đây

    // Lấy tất cả người dùng
    $users = User::paginate(10);

    // Chọn những trường bạn muốn trả về, bao gồm cả password
    $users->transform(function ($user) {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'password' => $user->password, // Lưu ý: không nên làm điều này trong môi trường sản xuất
        ];
    });

    // Trả về danh sách người dùng
    return response()->json($users);
}

    public function register(Request $request)
    {
        // Lấy tất cả dữ liệu từ request, không phân biệt dạng dữ liệu
        $data = $request->all();

        // Thực hiện validate dữ liệu
        $validator = Validator::make($data, [
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:6',
            'password_confirmation' => 'required|string|same:password',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        // Tạo user mới với dữ liệu đã validate
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        // Tạo token cho user mới
        $token = JWTAuth::fromUser($user);

        return response()->json(compact('user', 'token'), 201);
    }
    public function login(Request $request)
    {
        //Log::info('Login attempt', $request->all()); // Log thông tin nhận được

        // Validate đầu vào để đảm bảo email và password đều có trong yêu cầu
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ]);

        if ($validator->fails()) {
            return response()->json(['error' => 'validation_error', 'messages' => $validator->errors()], 422);
        }

        // Lấy thông tin đăng nhập từ yêu cầu
        $credentials = $request->only('email', 'password');

        try {
// Thử đăng nhập với thông tin cung cấp
            if (!$token = JWTAuth::attempt($credentials)) {
                return response()->json(['error' => 'invalid_credentials'], 400);
            }
        } catch (JWTException $e) {
            return response()->json(['error' => 'could_not_create_token'], 500);
        }

        // Lấy thông tin người dùng sau khi đăng nhập thành công
        $user = auth()->user();

        // Kiểm tra role_id của người dùng
        $role_id = $user->role_id;

        // Trả về thông tin user, role_id và token
        return response()->json([
            'user' => $user,        // Thông tin người dùng'role_id' => $role_id,  // Vai trò của người dùng
            'token' => $token       // JWT token
        ]);
    }
    public function refreshToken(Request $request)
    {
        try {
            $token = JWTAuth::getToken();
            if (!$token) {
                return response()->json(['error' => 'token_not_provided'], 400);
            }

            $newToken = JWTAuth::refresh($token);
            return response()->json(['token' => $newToken]);
        } catch (TokenExpiredException $e) {
            return response()->json(['error' => 'token_expired'], $e->getCode());
        } catch (TokenInvalidException $e) {
            return response()->json(['error' => 'token_invalid'], $e->getCode());
        } catch (JWTException $e) {
            return response()->json(['error' => 'token_absent'], $e->getCode());
        }
    }

    public function getAuthenticatedUser(Request $request)
    {
        try {
            $user = JWTAuth::parseToken()->authenticate();

            if (!$user) {
                return response()->json(['user_not_found'], Response::HTTP_NOT_FOUND);
            }

        } catch (TokenExpiredException $e) {
            return response()->json(['token_expired'], Response::HTTP_UNAUTHORIZED);

        } catch (TokenInvalidException $e) {
            return response()->json(['token_invalid'], Response::HTTP_UNAUTHORIZED);

        } catch (JWTException $e) {
            return response()->json(['token_absent'], Response::HTTP_UNAUTHORIZED);
        }

        return response()->json(compact('user'));
    }
    public function getUserNameById($user_id)
    {
        // Tìm kiếm user theo ID
        $user = User::find($user_id);

        // Kiểm tra nếu không tìm thấy user
        if (!$user) {
            return response()->json(['error' => 'User not found'], 404);
        }

        // Trả về tên của người dùng
        return response()->json(['name' => $user->name]);
    }

}