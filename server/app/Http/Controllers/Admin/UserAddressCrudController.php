<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\City;
use App\Models\Province;
use App\Models\User;
use App\Models\UserShippingAddress;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserAddressCrudController extends Controller
{
    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        if (!$request->user_id) {
            return redirect()->route('dashboard.users.index');
        }

        $user = User::findOrFail($request->user_id);

        return Inertia::render('Admin/Users/ManageAddress', [
            'user' => $user
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'max:100',
            'shipping_name' => 'max:100',
            'shipping_phone' => 'numeric|digits_between:10,15',
            'shipping_email' => 'max:100|email',
            'shipping_address' => 'max:255',
            'shipping_province_id' => 'required|exists:provinces,id',
            'shipping_city_id' => 'required|exists:cities,id',
            'shipping_subdistrict_name' => 'max:255',
            'user_id' => 'required|exists:users,id'
        ]);

        $user = User::find($request->user_id);

        $data = $request->all();
        $province = Province::find($data['shipping_province_id']);
        $city = City::find($data['shipping_city_id']);

        $data['shipping_province_name'] = $province->province;
        $data['shipping_city_name'] = $city->type . ' ' . $city->city_name;

        $user->addresses()->create($data);

        session()->flash('success', 'User address has been created successfully');

        return redirect()->route('dashboard.users.show', $request->user_id);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $userAddress = UserShippingAddress::findOrFail($id);
        $user = User::find($userAddress->user_id);

        return Inertia::render('Admin/Users/ManageAddress', [
            'address' => $userAddress,
            'user' => $user
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $request->validate([
            'title' => 'max:100',
            'shipping_name' => 'max:100',
            'shipping_phone' => 'numeric|digits_between:10,15',
            'shipping_email' => 'max:100|email',
            'shipping_address' => 'max:255',
            'shipping_province_id' => 'required|exists:provinces,id',
            'shipping_city_id' => 'required|exists:cities,id',
            'shipping_subdistrict_name' => 'max:255',
            'user_id' => 'required|exists:users,id'
        ]);

        $userAddress = UserShippingAddress::find($id);

        $data = $request->all();
        $province = Province::find($data['shipping_province_id']);
        $city = City::find($data['shipping_city_id']);

        $data['shipping_province_name'] = $province->province;
        $data['shipping_city_name'] = $city->type . ' ' . $city->city_name;

        $userAddress->fill($data);
        $userAddress->save();

        session()->flash('success', 'User address has been updated successfully');

        return redirect()->route('dashboard.users.show', $userAddress->user_id);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
        $userAddress = UserShippingAddress::findOrFail($id);

        $userAddress->delete();

        session()->flash('success', 'User address has been deleted successfully');

        return redirect()->route('dashboard.users.show', $userAddress->user_id);
    }
}
