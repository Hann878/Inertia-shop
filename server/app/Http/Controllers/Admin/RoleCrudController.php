<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Role;

class RoleCrudController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        //
        $roleQuery = Role::query();
        $roleQuery->when($request->search, function ($query, $search) {
            $query->where('name', 'LIKE', '%' . $search . '%')->orWhere('display_name', 'LIKE', '%' . $search . '%');
        });

        $roles = $roleQuery->paginate(2);

        return Inertia::render('Admin/Roles/Index', [
            'roles' => $roles
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
        return Inertia::render('Admin/Roles/Manage');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // validasi
        $request->validate([
            'name' => 'required|max:255|unique:roles,name',
            'display_name' => 'required|max:255'
        ]);

        // simpan ke db
        Role::create($request->all());

        // tampilkan flash message
        session()->flash('success', "Role has been created successfully");

        return redirect()->route('dashboard.roles.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
        $role = Role::findOrFail($id);

        return Inertia::render('Admin/Roles/Manage', ['role' => $role]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
        $request->validate([
            'name' => 'max:255|unique:roles,name,' . $id,
            'display_name' => 'max:255'
        ]);

        $role = Role::find($id);
        $role->fill($request->all());
        $role->save();

        session()->flash('success', 'Role has been updated successfully');

        return redirect()->route('dashboard.roles.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
        $role = Role::find($id);

        $role->delete();

        session()->flash('success', 'Role has been deleted successfully');

        return redirect()->route('dashboard.roles.index');
    }
}
