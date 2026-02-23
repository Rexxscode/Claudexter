<?php

namespace Tests\Feature;

use App\Models\Startup;
use App\Models\Team;
use App\Models\User;
use App\Services\StartupGameService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DeterministicStartupGameService extends StartupGameService
{
    public function __construct(
        private bool $forceRandomEvent = false,
        private ?array $forcedEventData = null
    ) {}

    protected function shouldTriggerRandomEvent(): bool
    {
        return $this->forceRandomEvent;
    }

    protected function getRandomEventData(): array
    {
        if ($this->forcedEventData) {
            return $this->forcedEventData;
        }

        return parent::getRandomEventData();
    }
}

class StartupGameServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_hire_team_decision_creates_team_and_weekly_log(): void
    {
        $startup = $this->createStartup();
        $service = new DeterministicStartupGameService();

        $result = $service->processWeek($startup, 'hire_team', [
            'type' => 'designer',
            'count' => 2,
        ]);

        $updated = $result['startup'];

        $this->assertSame(2, $updated->week);
        $this->assertNull($result['event']);
        $this->assertSame(1, $updated->teams()->where('type', 'designer')->count());
        $this->assertSame(2, (int) $updated->teams()->where('type', 'designer')->first()->count);

        $this->assertDatabaseHas('weekly_logs', [
            'startup_id' => $startup->id,
            'week' => 2,
            'decision_made' => 'hire_team',
        ]);
    }

    public function test_random_event_effect_is_applied_when_forced(): void
    {
        $startup = $this->createStartup();
        $service = new DeterministicStartupGameService(
            forceRandomEvent: true,
            forcedEventData: [
                'title' => 'Synthetic Shock',
                'description' => 'Deterministic event for testing.',
                'type' => 'warning',
                'effects' => [
                    'investor_trust' => -10,
                    'cash' => -2000,
                ],
            ]
        );

        $baselineTrust = $startup->investor_trust;

        $result = $service->processWeek($startup, 'rest_week');
        $updated = $result['startup'];

        $this->assertNotNull($result['event']);
        $this->assertSame('Synthetic Shock', $result['event']->title);
        $this->assertSame($baselineTrust - 10, $updated->investor_trust);
        $this->assertDatabaseHas('events', [
            'startup_id' => $startup->id,
            'title' => 'Synthetic Shock',
        ]);
    }

    public function test_game_over_end_condition_is_triggered_when_cash_runs_out(): void
    {
        $startup = $this->createStartup([
            'cash' => 500,
            'market_share' => 0,
            'product_quality' => 20,
        ]);

        Team::create([
            'startup_id' => $startup->id,
            'type' => 'engineer',
            'name' => 'Heavy Burn Team',
            'count' => 40,
            'salary_per_person' => 9000,
            'skill_level' => 55,
            'is_active' => true,
        ]);

        $service = new DeterministicStartupGameService();
        $result = $service->processWeek($startup, 'rest_week');
        $updated = $result['startup'];

        $this->assertSame('game_over', $updated->status);
        $this->assertDatabaseHas('events', [
            'startup_id' => $startup->id,
            'title' => 'Startup Failed',
            'type' => 'critical',
        ]);
    }

    public function test_won_end_condition_is_triggered_at_high_market_share(): void
    {
        $startup = $this->createStartup([
            'market_share' => 65,
            'cash' => 100000,
            'product_quality' => 90,
        ]);

        $service = new DeterministicStartupGameService();
        $result = $service->processWeek($startup, 'rest_week');
        $updated = $result['startup'];

        $this->assertSame('won', $updated->status);
        $this->assertDatabaseHas('events', [
            'startup_id' => $startup->id,
            'title' => 'Market Domination',
            'type' => 'positive',
        ]);
    }

    private function createStartup(array $overrides = []): Startup
    {
        $user = User::factory()->create();

        $startup = Startup::create(array_merge([
            'user_id' => $user->id,
            'name' => 'Test Startup',
            'tech_stack' => 'laravel',
            'funding_source' => 'angel',
            'difficulty' => 1,
            'status' => 'active',
            'week' => 1,
            'cash' => 75000,
            'burn_rate' => 0,
            'growth_rate' => 0,
            'market_share' => 5,
            'investor_trust' => 60,
            'team_morale' => 70,
            'product_quality' => 35,
            'revenue' => 0,
        ], $overrides));

        Team::create([
            'startup_id' => $startup->id,
            'type' => 'engineer',
            'name' => 'Core Engineer Team',
            'count' => 2,
            'salary_per_person' => 8000,
            'skill_level' => 55,
            'is_active' => true,
        ]);

        return $startup->refresh();
    }
}
