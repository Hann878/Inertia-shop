<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;

class ProductController extends Controller
{
    //
    public function index(Request $request)
    {
        try {
            $productQuery = Product::query();

            $productQuery->when($request->search, function ($query, $search) {
                return $query->where('title', 'like', '%' . $search . '%');
            });

            $products = $productQuery->with('categories')->paginate($request->per_page ?? 10);

            return $this->sendResponse($products, 'Retrieved products successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function show($slug)
    {
        try {
            $product = Product::where('slug', $slug)->with('categories')->first();

            if (!$product) {
                return $this->sendError('Product not found', [], 404);
            }

            return $this->sendResponse($product, 'Retrieved product successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }
}
