<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class WeeklyLog extends Model
{
    use HasFactory;

    protected $fillable = [
        'startup_id',
        'week',
        'cash',
        'burn_rate',
        'growth_rate',
        'market_share',
        'investor_trust',
        'team_morale',
        'product_quality',
        'revenue',
        'decision_made',
        'decision_details',
    ];

    protected $casts = [
        'cash' => 'decimal:2',
        'burn_rate' => 'decimal:2',
        'growth_rate' => 'decimal:2',
        'market_share' => 'decimal:2',
        'revenue' => 'decimal:2',
        'decision_details' => 'array',
    ];

    public function startup(): BelongsTo
    {
        return $this->belongsTo(Startup::class);
    }
}
