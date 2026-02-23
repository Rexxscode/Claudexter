<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Startup extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'name',
        'tech_stack',
        'funding_source',
        'status',
        'week',
        'cash',
        'burn_rate',
        'growth_rate',
        'market_share',
        'investor_trust',
        'team_morale',
        'product_quality',
        'revenue',
        'difficulty',
    ];

    protected $casts = [
        'cash' => 'decimal:2',
        'burn_rate' => 'decimal:2',
        'growth_rate' => 'decimal:2',
        'market_share' => 'decimal:2',
        'revenue' => 'decimal:2',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function teams(): HasMany
    {
        return $this->hasMany(Team::class)->where('is_active', true);
    }

    public function allTeams(): HasMany
    {
        return $this->hasMany(Team::class);
    }

    public function events(): HasMany
    {
        return $this->hasMany(GameEvent::class);
    }

    public function weeklyLogs(): HasMany
    {
        return $this->hasMany(WeeklyLog::class)->orderBy('week');
    }

    public function isActive(): bool
    {
        return $this->status === 'active';
    }

    public function isGameOver(): bool
    {
        return $this->status === 'game_over';
    }

    public function isWon(): bool
    {
        return $this->status === 'won';
    }

    public function getTotalTeamSize(): int
    {
        return $this->teams()->sum('count');
    }

    public function getEngineerCount(): int
    {
        return $this->teams()->where('type', 'engineer')->sum('count');
    }

    public function getMarketingCount(): int
    {
        return $this->teams()->where('type', 'marketing')->sum('count');
    }
}
