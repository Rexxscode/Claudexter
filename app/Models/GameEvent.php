<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class GameEvent extends Model
{
    use HasFactory;

    protected $table = 'events';

    protected $fillable = [
        'startup_id',
        'title',
        'description',
        'type',
        'week',
        'effects',
        'is_read',
    ];

    protected $casts = [
        'effects' => 'array',
        'is_read' => 'boolean',
    ];

    public function startup(): BelongsTo
    {
        return $this->belongsTo(Startup::class);
    }
}
