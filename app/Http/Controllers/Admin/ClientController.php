<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ClientRequest;
use App\Models\Client;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ClientController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Clients/Index', [
            'clients' => Client::orderBy('sort_order')->latest()->paginate(20),
            'status' => session('status'),
        ]);
    }

    public function store(ClientRequest $request): RedirectResponse
    {
        $data = $request->safe()->except(['image']);

        if ($request->hasFile('image')) {
            $data['image'] = '/storage/' . $request->file('image')->store('clients', 'public');
        }

        Client::create($data);

        return back()->with('status', 'Client created successfully.');
    }

    public function update(ClientRequest $request, Client $client): RedirectResponse
    {
        $data = $request->safe()->except(['image']);

        if ($request->hasFile('image')) {
            if ($client->image && str_starts_with($client->image, '/storage/')) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $client->image));
            }
            $data['image'] = '/storage/' . $request->file('image')->store('clients', 'public');
        }

        $client->update($data);

        return back()->with('status', 'Client updated successfully.');
    }

    public function destroy(Client $client): RedirectResponse
    {
        if ($client->image && str_starts_with($client->image, '/storage/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $client->image));
        }

        $client->delete();

        return back()->with('status', 'Client deleted successfully.');
    }
}
