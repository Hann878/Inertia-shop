<?php

namespace App\Services;

use App\Models\Cart;
use Illuminate\Support\Facades\Http;

class RajaongkirService
{


    public function calculateCost($destination_id, $weight)
    {
        $response = Http::withHeader('key', env('RAJAONGKIR_API_KEY'))
            ->post('https://api.rajaongkir.com/starter/cost', [
                'origin' => 153,
                'destination' => $destination_id,
                'weight' => $weight,
                'courier' => 'jne'
            ]);

        $shippingMethodData = [];

        /*
                service_name: 'Jalur Nugraha Ekakurir (JNE)',
                service_code: 'jne',
                services: [{
                    name: 'CTC',
                    description: 'JNE City Courier',
                    cost: 10000,
                    etd: "1-2"
                }]
            */
        $results = $response->json()['rajaongkir']['results'];
        foreach ($results as $key => $result) {
            $shippingMethodData[] = [
                'service_name' => $result['name'],
                'service_code' => $result['code'],
                'services' => []
            ];

            foreach ($result['costs'] as $cost) {
                $shippingMethodData[$key]['services'][] = [
                    'name' => $cost['service'],
                    'description' => $cost['description'],
                    'cost' => $cost['cost'][0]['value'],
                    'etd' => $cost['cost'][0]['etd']
                ];
            }
        }

        return $shippingMethodData;
    }
}
