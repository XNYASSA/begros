<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use App\Models\HotelBooking;
use App\Models\QuotationRequest;
use Illuminate\Support\Carbon;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $since = Carbon::now()->subDays(7);

        return Inertia::render('Dashboard', [
            'stats' => [
                'contacts' => [
                    'total' => ContactMessage::count(),
                    'recent' => ContactMessage::where('created_at', '>=', $since)->count(),
                ],
                'hotelBookings' => [
                    'total' => HotelBooking::count(),
                    'recent' => HotelBooking::where('created_at', '>=', $since)->count(),
                ],
                'quotations' => [
                    'total' => QuotationRequest::count(),
                    'recent' => QuotationRequest::where('created_at', '>=', $since)->count(),
                ],
            ],
            'recentContacts' => ContactMessage::latest()->take(10)->get(),
            'recentHotelBookings' => HotelBooking::latest()->take(10)->get(),
            'recentQuotations' => QuotationRequest::latest()->take(10)->get(),
        ]);
    }
}
