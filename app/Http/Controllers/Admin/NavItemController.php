<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\NavItemRequest;
use App\Models\NavItem;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class NavItemController extends Controller
{
    public function index(): Response
    {
        $topLevel = NavItem::whereNull('parent_id')
            ->with(['children' => fn ($q) => $q->withoutGlobalScopes()->orderBy('sort_order')])
            ->orderBy('sort_order')
            ->get();

        $allChildren = NavItem::whereNotNull('parent_id')
            ->with('parent')
            ->orderBy('sort_order')
            ->get()
            ->groupBy('parent_id');

        $ordered = collect();
        foreach ($topLevel as $parent) {
            $ordered->push($parent);
            foreach ($allChildren->get($parent->id, []) as $child) {
                $ordered->push($child);
            }
        }

        return Inertia::render('Admin/NavItems/Index', [
            'navItems' => $ordered->values(),
            'parents' => NavItem::whereNull('parent_id')->orderBy('sort_order')->get(['id', 'label']),
            'status' => session('status'),
        ]);
    }

    public function store(NavItemRequest $request): RedirectResponse
    {
        NavItem::create($request->validated());

        return back()->with('status', 'Menu item created successfully.');
    }

    public function update(NavItemRequest $request, NavItem $navItem): RedirectResponse
    {
        $navItem->update($request->validated());

        return back()->with('status', 'Menu item updated successfully.');
    }

    public function destroy(NavItem $navItem): RedirectResponse
    {
        $navItem->delete();

        return back()->with('status', 'Menu item deleted successfully.');
    }
}
