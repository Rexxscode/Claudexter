<?php

namespace App\Services;

use App\Models\GameEvent;
use App\Models\Startup;
use App\Models\WeeklyLog;

class StartupGameService
{
    private array $randomEvents = [
        [
            'title' => 'Server Outage',
            'description' => 'Your servers were down for 6 hours. Users are frustrated.',
            'type' => 'critical',
            'effects' => ['investor_trust' => -8, 'market_share' => -1.5, 'team_morale' => -5],
        ],
        [
            'title' => 'Investor Pulled Out',
            'description' => 'An angel investor withdrew support and cash reserves dropped.',
            'type' => 'critical',
            'effects' => ['cash' => -15000, 'investor_trust' => -12],
        ],
        [
            'title' => 'Critical Bug Found',
            'description' => 'A severe production bug reduced product quality and confidence.',
            'type' => 'critical',
            'effects' => ['product_quality' => -10, 'market_share' => -1, 'team_morale' => -5],
        ],
        [
            'title' => 'Key Engineer Resigned',
            'description' => 'Your lead engineer resigned. Morale and product quality dropped.',
            'type' => 'warning',
            'effects' => ['product_quality' => -8, 'team_morale' => -10, 'burn_rate' => -2000],
        ],
        [
            'title' => 'Negative Press Coverage',
            'description' => 'A tech blog published a negative review and growth slowed down.',
            'type' => 'warning',
            'effects' => ['market_share' => -2, 'investor_trust' => -5],
        ],
        [
            'title' => 'Product Went Viral',
            'description' => 'Your product was featured and user adoption spiked.',
            'type' => 'positive',
            'effects' => ['market_share' => 3, 'growth_rate' => 5, 'investor_trust' => 10],
        ],
        [
            'title' => 'Partnership Signed',
            'description' => 'A strategic partnership improved your reach and revenue.',
            'type' => 'positive',
            'effects' => ['cash' => 10000, 'investor_trust' => 8, 'market_share' => 1.5],
        ],
        [
            'title' => 'Won Startup Competition',
            'description' => 'You won a regional startup competition and received a prize.',
            'type' => 'positive',
            'effects' => ['cash' => 20000, 'investor_trust' => 15, 'team_morale' => 15],
        ],
        [
            'title' => 'Team Retreat Success',
            'description' => 'A team retreat improved morale and execution quality.',
            'type' => 'positive',
            'effects' => ['team_morale' => 15, 'product_quality' => 5],
        ],
        [
            'title' => 'Infrastructure Cost Spike',
            'description' => 'Cloud infrastructure costs unexpectedly increased.',
            'type' => 'warning',
            'effects' => ['cash' => -5000, 'burn_rate' => 2000],
        ],
        [
            'title' => 'A/B Test Success',
            'description' => 'A product experiment boosted conversion and growth.',
            'type' => 'positive',
            'effects' => ['market_share' => 2, 'growth_rate' => 3],
        ],
        [
            'title' => 'Security Breach',
            'description' => 'A data incident hurt user and investor confidence.',
            'type' => 'critical',
            'effects' => ['investor_trust' => -20, 'market_share' => -3, 'team_morale' => -10],
        ],
        [
            'title' => 'App Store Feature',
            'description' => 'Your app was featured and downloads surged.',
            'type' => 'positive',
            'effects' => ['market_share' => 4, 'growth_rate' => 6, 'cash' => 5000],
        ],
        [
            'title' => 'New Market Opportunity',
            'description' => 'A new segment opened up and your TAM expanded.',
            'type' => 'positive',
            'effects' => ['growth_rate' => 4, 'investor_trust' => 6],
        ],
        [
            'title' => 'Competitor Copied Feature',
            'description' => 'A competitor copied your key feature and diluted momentum.',
            'type' => 'warning',
            'effects' => ['market_share' => -1.5, 'investor_trust' => -3],
        ],
    ];

    public function processWeek(Startup $startup, string $decision, array $decisionDetails = []): array
    {
        $startup->load('teams');

        $startup = $this->applyDecision($startup, $decision, $decisionDetails);
        $startup = $this->recalculateMetrics($startup);

        $event = null;
        if ($this->shouldTriggerRandomEvent()) {
            $event = $this->triggerRandomEvent($startup);
        }

        $startup->week += 1;
        $startup = $this->checkEndConditions($startup);

        $this->logWeek($startup, $decision, $decisionDetails);

        $startup->save();

        return [
            'startup' => $startup->fresh(['teams', 'events' => fn ($query) => $query->latest()->take(5), 'weeklyLogs']),
            'event' => $event,
        ];
    }

    private function applyDecision(Startup $startup, string $decision, array $details): Startup
    {
        switch ($decision) {
            case 'hire_team':
                $type = $details['type'] ?? 'engineer';
                $count = max(1, (int) ($details['count'] ?? 1));
                $salary = \App\Models\Team::getSalaryByType($type);

                $startup->teams()->create([
                    'type' => $type,
                    'name' => \App\Models\Team::getTypeLabel($type) . ' Team',
                    'count' => $count,
                    'salary_per_person' => $salary,
                    'skill_level' => random_int(40, 70),
                ]);

                $startup->team_morale = min(100, $startup->team_morale + 3);
                break;

            case 'fire_team':
                $teamId = $details['team_id'] ?? null;
                $team = $teamId
                    ? $startup->teams()->find($teamId)
                    : $startup->teams()->first();

                if ($team) {
                    $team->update(['is_active' => false]);
                    $startup->team_morale = max(0, $startup->team_morale - 10);
                }
                break;

            case 'pivot_product':
                $cost = 15000 * $startup->difficulty;
                $startup->cash -= $cost;
                $startup->product_quality = min(100, $startup->product_quality + 20);
                $startup->team_morale = max(0, $startup->team_morale - 5);
                $startup->market_share = max(0, $startup->market_share - 2);
                break;

            case 'launch_campaign':
                $budget = (float) ($details['budget'] ?? 5000);
                $startup->cash -= $budget;
                $effect = min(10, $budget / 1000);
                $startup->market_share = min(100, $startup->market_share + $effect);
                $startup->growth_rate = min(100, $startup->growth_rate + $effect / 2);
                break;

            case 'raise_funding':
                $type = $details['funding_type'] ?? 'angel';
                $amount = match ($type) {
                    'angel' => 50000 + random_int(0, 25000),
                    'vc' => 200000 + random_int(0, 100000),
                    'grant' => 20000 + random_int(0, 10000),
                    default => 10000,
                };

                if ($type === 'vc' && $startup->investor_trust < 60) {
                    $amount = 0;
                    GameEvent::create([
                        'startup_id' => $startup->id,
                        'title' => 'VC Rejected Pitch',
                        'description' => 'The VC firm passed on your pitch. Build more trust first.',
                        'type' => 'critical',
                        'week' => $startup->week,
                        'effects' => ['investor_trust' => -5],
                    ]);

                    $startup->investor_trust = max(0, $startup->investor_trust - 5);
                } else {
                    $startup->cash += $amount;
                    $startup->investor_trust = min(100, $startup->investor_trust + 5);
                }
                break;

            case 'improve_product':
                $startup->cash -= 8000;
                $startup->product_quality = min(100, $startup->product_quality + 10);
                $startup->team_morale = min(100, $startup->team_morale + 5);
                break;

            case 'rest_week':
                $startup->team_morale = min(100, $startup->team_morale + 8);
                break;

            case 'team_training':
                $trainingBudget = 6000;
                $startup->cash -= $trainingBudget;
                $startup->product_quality = min(100, $startup->product_quality + 6);
                $startup->team_morale = min(100, $startup->team_morale + 4);

                $startup->teams()->each(function ($team): void {
                    $team->update([
                        'skill_level' => min(100, $team->skill_level + random_int(3, 8)),
                    ]);
                });
                break;

            case 'optimize_costs':
                $startup->teams()->each(function ($team): void {
                    $reducedSalary = max(2500, (float) $team->salary_per_person * 0.94);
                    $team->update([
                        'salary_per_person' => round($reducedSalary, 2),
                    ]);
                });

                $startup->team_morale = max(0, $startup->team_morale - 4);
                $startup->investor_trust = min(100, $startup->investor_trust + 2);
                break;
        }

        return $startup;
    }

    private function recalculateMetrics(Startup $startup): Startup
    {
        $startup->load('teams');

        $totalSalary = $startup->teams->sum(fn ($team) => $team->count * $team->salary_per_person);
        $overhead = 2000 + ($startup->difficulty * 500);
        $startup->burn_rate = $totalSalary + $overhead;

        $techMultiplier = match ($startup->tech_stack) {
            'golang' => 1.3,
            'nodejs' => 1.2,
            'laravel' => 1.15,
            'python' => 1.1,
            'ruby' => 1.05,
            default => 1.0,
        };

        $engineerCount = $startup->teams->where('type', 'engineer')->sum('count');
        $designerCount = $startup->teams->where('type', 'designer')->sum('count');
        $weightedSkillTotal = $startup->teams->sum(fn ($team) => $team->skill_level * $team->count);
        $teamSize = max(1, (int) $startup->teams->sum('count'));
        $avgSkillLevel = $weightedSkillTotal / $teamSize;
        $qualityBoost = ($engineerCount * 1.5) + ($designerCount * 1.0) + ($avgSkillLevel / 50);
        $startup->product_quality = min(100, $startup->product_quality + ($qualityBoost * $techMultiplier * 0.05));

        $marketingCount = $startup->teams->where('type', 'marketing')->sum('count');
        $salesCount = $startup->teams->where('type', 'sales')->sum('count');
        $marketingEffect = ($marketingCount * 0.4) + ($salesCount * 0.3);

        $growthBase = ($startup->product_quality / 100 * 5)
            + $marketingEffect
            + ($startup->investor_trust / 100 * 2)
            + ($avgSkillLevel / 100)
            - ($startup->burn_rate / 100000 * 2);

        $startup->growth_rate = min(100, max(-20, $growthBase * $techMultiplier));

        $shareGrowth = ($startup->growth_rate / 100) * 2 * (1 - $startup->market_share / 100);
        $startup->market_share = min(100, max(0, $startup->market_share + $shareGrowth));

        $baseRevenue = 100000;
        $startup->revenue = round($startup->market_share / 100 * $baseRevenue, 2);

        $weeklyRevenue = $startup->revenue / 4;
        $weeklyBurn = $startup->burn_rate / 4;
        $startup->cash = round($startup->cash + $weeklyRevenue - $weeklyBurn, 2);

        $moraleDecay = max(0, ($startup->burn_rate / 20000) - ($startup->revenue / 50000));
        $startup->team_morale = max(0, min(100, $startup->team_morale - $moraleDecay));

        return $startup;
    }

    private function triggerRandomEvent(Startup $startup): GameEvent
    {
        $eventData = $this->getRandomEventData();

        foreach ($eventData['effects'] as $stat => $value) {
            $this->applyEffect($startup, $stat, $value);
        }

        $event = GameEvent::create([
            'startup_id' => $startup->id,
            'title' => $eventData['title'],
            'description' => $eventData['description'],
            'type' => $eventData['type'],
            'week' => $startup->week,
            'effects' => $eventData['effects'],
        ]);

        $startup->save();

        return $event;
    }

    protected function shouldTriggerRandomEvent(): bool
    {
        return random_int(1, 100) <= 30;
    }

    protected function getRandomEventData(): array
    {
        return $this->randomEvents[array_rand($this->randomEvents)];
    }

    private function applyEffect(Startup $startup, string $stat, float|int $value): void
    {
        if ($stat === 'cash') {
            $startup->cash = max(0, $startup->cash + $value);

            return;
        }

        if ($stat === 'burn_rate') {
            $startup->burn_rate = max(0, $startup->burn_rate + $value);

            return;
        }

        $attributeExists = in_array($stat, $startup->getFillable(), true)
            || array_key_exists($stat, $startup->getAttributes());

        if (!$attributeExists) {
            return;
        }

        $newValue = $startup->{$stat} + $value;

        if (in_array($stat, ['market_share', 'investor_trust', 'team_morale', 'product_quality'], true)) {
            $newValue = max(0, min(100, $newValue));
        }

        if ($stat === 'growth_rate') {
            $newValue = max(-20, min(100, $newValue));
        }

        $startup->{$stat} = $newValue;
    }

    private function checkEndConditions(Startup $startup): Startup
    {
        if ($startup->cash <= 0) {
            $startup->status = 'game_over';
            GameEvent::create([
                'startup_id' => $startup->id,
                'title' => 'Startup Failed',
                'description' => 'You ran out of cash. The startup is shutting down.',
                'type' => 'critical',
                'week' => $startup->week,
                'effects' => [],
            ]);
        } elseif ($startup->market_share >= 60) {
            $startup->status = 'won';
            GameEvent::create([
                'startup_id' => $startup->id,
                'title' => 'Market Domination',
                'description' => "You've captured more than 60% market share.",
                'type' => 'positive',
                'week' => $startup->week,
                'effects' => [],
            ]);
        }

        return $startup;
    }

    private function logWeek(Startup $startup, string $decision, array $details): void
    {
        $week = max(1, (int) ($startup->week ?? 1));

        WeeklyLog::create([
            'startup_id' => $startup->id,
            'week' => $week,
            'cash' => $startup->cash,
            'burn_rate' => $startup->burn_rate,
            'growth_rate' => $startup->growth_rate,
            'market_share' => $startup->market_share,
            'investor_trust' => $startup->investor_trust,
            'team_morale' => $startup->team_morale,
            'product_quality' => $startup->product_quality,
            'revenue' => $startup->revenue,
            'decision_made' => $decision,
            'decision_details' => $details,
        ]);
    }

    public function initializeStartup(Startup $startup): void
    {
        $initialTeams = match ($startup->funding_source) {
            'bootstrapping' => [
                ['type' => 'engineer', 'count' => 1],
            ],
            'angel' => [
                ['type' => 'engineer', 'count' => 2],
                ['type' => 'marketing', 'count' => 1],
            ],
            'vc' => [
                ['type' => 'engineer', 'count' => 3],
                ['type' => 'designer', 'count' => 1],
                ['type' => 'marketing', 'count' => 2],
                ['type' => 'sales', 'count' => 1],
            ],
            default => [['type' => 'engineer', 'count' => 1]],
        };

        foreach ($initialTeams as $team) {
            $salary = \App\Models\Team::getSalaryByType($team['type']);

            $startup->allTeams()->create([
                'type' => $team['type'],
                'name' => \App\Models\Team::getTypeLabel($team['type']) . ' Team',
                'count' => $team['count'],
                'salary_per_person' => $salary,
                'skill_level' => random_int(45, 65),
            ]);
        }

        $startup = $this->recalculateMetrics($startup);
        $startup->save();

        $this->logWeek($startup, 'start', []);
    }
}
