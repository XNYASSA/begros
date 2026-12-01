<?php

namespace App\Http\Controllers;

use App\Models\QuotationRequest;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;

class QuotationController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'company' => 'nullable|string|max:255',
            'service_type' => 'required|string|max:255',
            'currency' => 'required|in:EUR,USD',
            'budget' => 'nullable|string|max:100',
            'special_requests' => 'nullable|string|max:3000',
        ]);

        QuotationRequest::create($validated);

        try {
            $opsEmail = config('mail.ops_email', 'nyassaxavier@gmail.com');

            $body = "Nouvelle demande de devis\n\n"
                . 'Nom: ' . $validated['name'] . "\n"
                . 'Email: ' . $validated['email'] . "\n"
                . 'Téléphone: ' . ($validated['phone'] ?? 'N/A') . "\n"
                . 'Société: ' . ($validated['company'] ?? 'N/A') . "\n"
                . 'Service concerné: ' . $validated['service_type'] . "\n"
                . 'Devise: ' . $validated['currency'] . "\n"
                . 'Budget estimatif: ' . ($validated['budget'] ?? 'N/A') . ' ' . $validated['currency'] . "\n"
                . 'Demandes spéciales: ' . ($validated['special_requests'] ?? 'N/A');

            Mail::raw($body, function ($mail) use ($validated, $opsEmail) {
                $mail->to($opsEmail)
                     ->from(config('mail.from.address'))
                     ->subject('Demande de devis - ' . $validated['service_type'])
                     ->replyTo($validated['email'], $validated['name']);
            });

            Mail::raw(
                'Merci pour votre demande de devis. Notre équipe commerciale vous recontactera rapidement.',
                function ($mail) use ($validated) {
                    $mail->to($validated['email'])
                         ->from(config('mail.from.address'))
                         ->subject("Confirmation de votre demande de devis - Begro's Group");
                }
            );

            return response()->json([
                'success' => true,
                'message' => 'Votre demande de devis a été envoyée. Notre équipe commerciale vous recontactera rapidement.',
            ]);
        } catch (\Exception $e) {
            Log::error('Erreur lors de l\'envoi de la demande de devis: ' . $e->getMessage());

            return response()->json([
                'success' => false,
                'message' => "Une erreur est survenue lors de l'envoi de votre demande. Veuillez réessayer.",
            ], 500);
        }
    }
}
