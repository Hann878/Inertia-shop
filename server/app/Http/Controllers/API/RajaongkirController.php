<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Cart;
use App\Models\City;
use App\Models\Province;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Validator;
use App\Services\RajaongkirService;

class RajaongkirController extends Controller
{
    public $rajaongkirService;

    public function __construct(RajaongkirService $rajaongkirService)
    {
        $this->rajaongkirService = $rajaongkirService;
    }
    //
    public function migration()
    {
        $responseProvince = Http::withHeader('key', env('RAJAONGKIR_API_KEY'))
            ->get('https://api.rajaongkir.com/starter/province');

        $responseCity = Http::withHeader('key', env('RAJAONGKIR_API_KEY'))
            ->get('https://api.rajaongkir.com/starter/city');

        foreach ($responseProvince['rajaongkir']['results'] as $province) {
            $provinceData = Province::find($province['province_id']);
            if (!$provinceData) {
                Province::create([
                    'id' => $province['province_id'],
                    'province' => $province['province']
                ]);
            }
        }

        foreach ($responseCity['rajaongkir']['results'] as $city) {
            $cityData = City::find($city['city_id']);
            if (!$cityData) {
                City::create([
                    'id' => $city['city_id'],
                    'province_id' => $city['province_id'],
                    'city_name' => $city['city_name'],
                    'type' => $city['type'],
                    'province' => $city['province'],
                    'postal_code' => $city['postal_code']
                ]);
            }
        }

        return response()->json(['message' => 'Migration success']);
    }

    // 4 api, get provinces, get province by id, get cities by province id, get city by id
    public function provinces()
    {
        try {
            $provinces = Province::all();
            return $this->sendResponse($provinces, 'Provinces retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function cities($province_id)
    {
        try {
            $cities = City::where('province_id', $province_id)->get();
            return $this->sendResponse($cities, 'Cities retrieved successfully');
        } catch (\Throwable $th) {
            return $this->sendError('Internal Server Error', [], 500);
        }
    }

    public function calculateCost(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'destination_id' => 'required|exists:cities,id',
            ]);

            if ($validator->fails()) {
                return $this->sendError('Validation Error', $validator->errors(), 422);
            }

            $cart = Cart::with('product')->where('user_id', auth()->user()->id)->get();

            if (count($cart) == 0) {
                return $this->sendError('Cart is empty', [], 400);
            }

            $weight = 0;
            foreach ($cart as $c) {
                $weight += $c->product->weight * $c->quantity;
            }

            $shippingMethodData = $this->rajaongkirService->calculateCost($request->destination_id, $weight);

            return $this->sendResponse($shippingMethodData, 'Shipping cost retrieved successfully');
        } catch (\Throwable $th) {
            dd($th->getMessage());
            return $this->sendError('Internal Server Error', [], 500);
        }
    }
}
