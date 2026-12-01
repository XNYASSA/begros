<?php

namespace App\Http\Controllers;

use App\Models\HotelBooking;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class HotelBookingController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'destination' => 'required|string|max:255',
            'checkin' => 'required|date',
            'checkout' => 'required|date|after_or_equal:checkin',
            'guests' => 'required|integer|min:1|max:50',
            'notes' => 'nullable|string|max:2000',
        ]);

        HotelBooking::create($validated);

        try {
            $opsEmail = config('mail.ops_email', 'nyassaxavier@gmail.com');

            $body = "Nouvelle demande de réservation d'hôtel\n\n"
                . 'Nom: ' . $validated['name'] . "\n"
                . 'Email: ' . $validated['email'] . "\n"
                . 'Téléphone: ' . ($validated['phone'] ?? 'N/A') . "\n"
                . 'Destination: ' . $validated['destination'] . "\n"
                . "Date d'arrivée: " . $validated['checkin'] . "\n"
                . 'Date de départ: ' . $validated['checkout'] . "\n"
                . 'Nombre de personnes: ' . $validated['guests'] . "\n"
                . 'Préférences: ' . ($validated['notes'] ?? 'N/A');

            Mail::raw($body, function ($mail) use ($validated, $opsEmail) {
                $mail->to($opsEmail)
                     ->from(config('mail.from.address'))
                     ->subject('Demande de réservation hôtel - ' . $validated['destination'])
                     ->replyTo($validated['email'], $validated['name']);
            });

            Mail::raw(
                "Merci pour votre demande de réservation d'hôtel. Notre équipe Ops vous recontactera rapidement pour confirmer votre séjour à " . $validated['destination'] . '.',
                function ($mail) use ($validated) {
                    $mail->to($validated['email'])
                         ->from(config('mail.from.address'))
                         ->subject("Confirmation de votre demande - Begro's Group");
                }
            );

            return response()->json([
                'success' => true,
                'message' => "Votre demande de réservation a été envoyée. Notre équipe vous recontactera rapidement.",
            ]);
        } catch (\Exception $e) {
            Log::error("Erreur lors de l'envoi de la demande de réservation hôtel: " . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => "Une erreur est survenue lors de l'envoi de votre demande. Veuillez réessayer.",
            ], 500);
        }
    }
}
