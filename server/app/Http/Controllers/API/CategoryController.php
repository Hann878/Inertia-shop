<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    //
    public function index()
    {
        try {
            $categories = Category::with('products')->get();

            return $this->sendResponse($categories, 'Categories retrieved successfully');
        } catch (\Throwable $th) {
            //throw $th;
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function show(string $slug)
    {
        try {
            $category = Category::where('slug', $slug)->with('products')->first();

            if (!$category) {
                return $this->sendError('Category not found', [], 404);
            }

            return $this->sendResponse($category, 'Category retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }
}
