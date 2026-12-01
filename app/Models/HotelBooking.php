<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HotelBooking extends Model
{
    protected $fillable = ['name', 'email', 'phone', 'destination', 'checkin', 'checkout', 'guests', 'notes'];

    protected $casts = [
        'checkin' => 'date',
        'checkout' => 'date',
    ];
}
