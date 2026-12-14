<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AdminNotification;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class NotificationController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Notifications/Index', [
            'items' => AdminNotification::latest()->get(),
            'status' => session('status'),
        ]);
    }

    public function readAndRedirect(AdminNotification $notification): RedirectResponse
    {
        if (! $notification->is_read) {
            $notification->update(['is_read' => true]);
        }

        return redirect($notification->url ?: '/admin/dashboard');
    }

    public function markAllRead(): RedirectResponse
    {
        AdminNotification::where('is_read', false)->update(['is_read' => true]);

        return back()->with('status', 'All notifications marked as read.');
    }

    public function destroyAll(): RedirectResponse
    {
        AdminNotification::truncate();

        return back()->with('status', 'All notifications deleted.');
    }

    public function destroy(AdminNotification $notification): RedirectResponse
    {
        $notification->delete();

        return back()->with('status', 'Notification deleted.');
    }
}
