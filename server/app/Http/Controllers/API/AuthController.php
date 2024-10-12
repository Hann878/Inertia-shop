<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use PDO;

class AuthController extends Controller
{
    // login,register,logout,
    public function login(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'email' => 'required|email|max:100',
                'password' => 'required|min:8|max:100'
            ]);

            if ($validator->fails()) {
                return $this->sendError('Validation Error', $validator->errors(), 422);
            }

            $credentials = $request->only('email', 'password');

            if (!auth()->attempt($credentials)) {
                return $this->sendError('Invalid Email / Password', [], 401);
            }

            $user = auth()->user();
            $token = $user->createToken('auth_token')->plainTextToken;

            return $this->sendResponse([
                'user' => $user,
                'access_token' => $token
            ], 'Logged in successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function register(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'name' => 'required|max:100',
                'email' => 'required|max:100|email|unique:users,email',
                'password' => 'required|min:8|max:100',
                'password_confirmation' => 'required|same:password'
            ]);

            if ($validator->fails()) {
                return $this->sendError('Validation Error', $validator->errors(), 422);
            }

            $user = User::create($request->only('name', 'email', 'password'));
            $token = $user->createToken('auth_token')->plainTextToken;

            $user->detail()->create();

            $user->assignRole('customer');

            return $this->sendResponse([
                'user' => $user,
                'access_token' => $token
            ], 'Registed User successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function me()
    {
        $user = User::with('detail')->find(auth()->user()->id);

        return $this->sendResponse($user, 'User has been retrieved successfully');
        try {
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function logout()
    {
        try {
            auth()->user()->tokens()->delete();

            return $this->sendResponse([], 'Logged out successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }
}
