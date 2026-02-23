<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Team extends Model
{
    use HasFactory;

    protected $fillable = [
        'startup_id',
        'type',
        'name',
        'count',
        'salary_per_person',
        'skill_level',
        'is_active',
    ];

    protected $casts = [
        'salary_per_person' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    public function startup(): BelongsTo
    {
        return $this->belongsTo(Startup::class);
    }

    public function getMonthlyCost(): float
    {
        return $this->count * $this->salary_per_person;
    }

    public static function getSalaryByType(string $type): float
    {
        return match($type) {
            'engineer'   => 8000,
            'designer'   => 6000,
            'marketing'  => 5000,
            'sales'      => 5500,
            'hr'         => 4500,
            default      => 5000,
        };
    }

    public static function getTypeLabel(string $type): string
    {
        return match($type) {
            'engineer'   => 'Software Engineer',
            'designer'   => 'UI/UX Designer',
            'marketing'  => 'Marketing Specialist',
            'sales'      => 'Sales Representative',
            'hr'         => 'HR Manager',
            default      => ucfirst($type),
        };
    }
}
