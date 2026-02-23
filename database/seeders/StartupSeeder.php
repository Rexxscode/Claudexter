<?php

namespace Database\Seeders;

use App\Models\Startup;
use App\Models\Team;
use App\Models\WeeklyLog;
use App\Models\User;
use Illuminate\Database\Seeder;

class StartupSeeder extends Seeder
{
    public function run(): void
    {
        $users = User::where('id', '>', 1)->get();
        $techStacks = ['laravel', 'nodejs', 'golang', 'python', 'ruby'];
        $fundingSources = ['bootstrapping', 'angel', 'vc'];

        foreach ($users as $index => $user) {
            $techStack = $techStacks[array_rand($techStacks)];
            $fundingSource = $fundingSources[array_rand($fundingSources)];
            $difficulty = rand(1, 3);

            $initialCash = match($fundingSource) {
                'bootstrapping' => 20000,
                'angel' => 75000,
                'vc' => 250000,
                default => 20000,
            };

            // Create startup with varied progress
            $weeks = rand(10, 50);
            $marketShare = min(rand(5, 55) + ($weeks * 0.5), 55);
            $cash = max($initialCash - ($weeks * rand(2000, 8000)), 5000);
            $investorTrust = min(rand(40, 80) + ($weeks * 0.3), 90);
            $teamMorale = rand(50, 85);
            $productQuality = rand(40, 80);
            $growthRate = rand(2, 15) + ($marketShare * 0.1);
            $revenue = $weeks * rand(1000, 5000);

            $startup = Startup::create([
                'user_id' => $user->id,
                'name' => $this->generateStartupName(),
                'tech_stack' => $techStack,
                'funding_source' => $fundingSource,
                'status' => $marketShare >= 60 ? 'won' : 'active',
                'week' => $weeks,
                'cash' => $cash,
                'burn_rate' => rand(5000, 25000),
                'growth_rate' => $growthRate,
                'market_share' => $marketShare,
                'investor_trust' => $investorTrust,
                'team_morale' => $teamMorale,
                'product_quality' => $productQuality,
                'revenue' => $revenue,
                'difficulty' => $difficulty,
            ]);

            // Create teams
            $teamTypes = match($fundingSource) {
                'bootstrapping' => [['engineer', 1, 8000]],
                'angel' => [['engineer', 2, 8000], ['marketing', 1, 5000]],
                'vc' => [['engineer', 3, 8000], ['designer', 1, 6000], ['marketing', 2, 5000], ['sales', 1, 5500]],
                default => [['engineer', 1, 8000]],
            };

            foreach ($teamTypes as $team) {
                Team::create([
                    'startup_id' => $startup->id,
                    'type' => $team[0],
                    'name' => ucfirst($team[0]) . ' Team',
                    'count' => $team[1],
                    'salary_per_person' => $team[2],
                    'skill_level' => rand(50, 85),
                    'is_active' => true,
                ]);
            }

            // Create weekly logs
            for ($week = 1; $week <= $weeks; $week++) {
                WeeklyLog::create([
                    'startup_id' => $startup->id,
                    'week' => $week,
                    'cash' => max($initialCash - ($week * rand(2000, 8000)), 1000),
                    'burn_rate' => rand(5000, 25000),
                    'growth_rate' => rand(2, 15) + (($week * 0.5) * 0.1),
                    'market_share' => min($week * 0.8 + rand(0, 3), 55),
                    'investor_trust' => min(40 + ($week * 0.5), 90),
                    'team_morale' => rand(50, 85),
                    'product_quality' => rand(40, 80),
                    'revenue' => $week * rand(1000, 5000),
                    'decision_made' => 'auto',
                    'decision_details' => 'Sample data',
                ]);
            }
        }
    }

    private function generateStartupName(): string
    {
        $prefixes = ['Tech', 'Smart', 'Cloud', 'Data', 'Digital', 'Cyber', 'Neo', 'Quantum', 'Apex', 'Nova'];
        $suffixes = ['Hub', 'Labs', 'Systems', 'Solutions', 'Works', 'Flow', 'Sync', 'Stack', 'Forge', 'Base'];

        return $prefixes[array_rand($prefixes)] . $suffixes[array_rand($suffixes)];
    }
}
