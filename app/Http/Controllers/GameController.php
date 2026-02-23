<?php

namespace App\Http\Controllers;

use App\Models\Startup;
use App\Services\StartupGameService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class GameController extends Controller
{
    public function __construct(private StartupGameService $engine) {}

    /**
     * Show the game setup page (new game).
     */
    public function setup(): Response
    {
        $user = auth()->user();
        $existingStartup = $user?->startup ?? null;

        return Inertia::render('Game/Setup', [
            'existingStartup' => $existingStartup ? [
                'id'     => $existingStartup->id,
                'name'   => $existingStartup->name,
                'status' => $existingStartup->status,
                'week'   => $existingStartup->week,
            ] : null,
            'auth' => [
                'user' => [
                    'id'   => $user->id,
                    'name' => $user->name,
                ],
            ],
        ]);
    }

    /**
     * Create a new startup and begin the game.
     */
    public function createStartup(Request $request): RedirectResponse
    {
        $request->validate([
            'name'           => 'required|string|max:100',
            'tech_stack'     => 'required|in:laravel,nodejs,golang,python,ruby',
            'funding_source' => 'required|in:bootstrapping,angel,vc',
            'difficulty'     => 'required|integer|between:1,3',
        ]);

        $user = auth()->user();
        
        // Delete old startup if exists
        $user->startup?->delete();

        $initialCash = match($request->funding_source) {
            'bootstrapping' => 20000,
            'angel'         => 75000,
            'vc'            => 250000,
            default         => 20000,
        };

        $startup = Startup::create([
            'user_id'        => $user->id,
            'name'           => $request->name,
            'tech_stack'     => $request->tech_stack,
            'funding_source' => $request->funding_source,
            'week'           => 1,
            'difficulty'     => $request->difficulty,
            'cash'           => $initialCash,
            'investor_trust' => match($request->funding_source) {
                'bootstrapping' => 30,
                'angel'         => 55,
                'vc'            => 75,
                default         => 30,
            },
        ]);

        // Initialize with default teams
        $this->engine->initializeStartup($startup);

        return redirect()->route('game.dashboard');
    }

    /**
     * Show the main game dashboard.
     */
    public function dashboard(): Response
    {
        $user    = auth()->user();
        $startup = $user->startup;

        if (!$startup) {
            return Inertia::render('Game/Setup', ['existingStartup' => null]);
        }

        $startup->load(['teams', 'weeklyLogs']);
        $recentEvents = $startup->events()->latest()->take(5)->get();

        return Inertia::render('Game/Dashboard', [
            'startup' => [
                'id'              => $startup->id,
                'name'            => $startup->name,
                'tech_stack'      => $startup->tech_stack,
                'funding_source'  => $startup->funding_source,
                'status'          => $startup->status,
                'week'            => $startup->week,
                'cash'            => (float) $startup->cash,
                'burn_rate'       => (float) $startup->burn_rate,
                'growth_rate'     => (float) $startup->growth_rate,
                'market_share'    => (float) $startup->market_share,
                'investor_trust'  => (int) $startup->investor_trust,
                'team_morale'     => (int) $startup->team_morale,
                'product_quality' => (int) $startup->product_quality,
                'revenue'         => (float) $startup->revenue,
                'difficulty'      => $startup->difficulty,
            ],
            'teams' => $startup->teams->map(fn ($t) => [
                'id'               => $t->id,
                'type'             => $t->type,
                'name'             => $t->name,
                'count'            => $t->count,
                'salary_per_person'=> (float) $t->salary_per_person,
                'skill_level'      => $t->skill_level,
            ]),
            'weeklyLogs' => $startup->weeklyLogs->map(fn ($log) => [
                'week'            => $log->week,
                'cash'            => (float) $log->cash,
                'burn_rate'       => (float) $log->burn_rate,
                'growth_rate'     => (float) $log->growth_rate,
                'market_share'    => (float) $log->market_share,
                'investor_trust'  => $log->investor_trust,
                'team_morale'     => $log->team_morale,
                'product_quality' => $log->product_quality,
                'revenue'         => (float) $log->revenue,
            ]),
            'recentEvents' => $recentEvents->map(fn ($e) => [
                'id'          => $e->id,
                'title'       => $e->title,
                'description' => $e->description,
                'type'        => $e->type,
                'week'        => $e->week,
                'effects'     => $e->effects,
                'is_read'     => $e->is_read,
            ]),
            'auth' => [
                'user' => [
                    'id'   => $user->id,
                    'name' => $user->name,
                ],
            ],
        ]);
    }

    /**
     * Process a weekly decision.
     */
    public function processDecision(Request $request): JsonResponse
    {
        $request->validate([
            'decision' => 'required|string|in:hire_team,fire_team,pivot_product,launch_campaign,raise_funding,improve_product,rest_week,team_training,optimize_costs',
            'details'  => 'nullable|array',
        ]);

        $user = auth()->user();
        $startup = $user->startup;

        if (!$startup || !$startup->isActive()) {
            return response()->json(['error' => 'No active startup found.'], 422);
        }

        $result = $this->engine->processWeek(
            $startup,
            $request->decision,
            $request->details ?? []
        );

        $updatedStartup = $result['startup'];
        $event          = $result['event'];

        return response()->json([
            'startup' => [
                'id'              => $updatedStartup->id,
                'name'            => $updatedStartup->name,
                'status'          => $updatedStartup->status,
                'week'            => $updatedStartup->week,
                'cash'            => (float) $updatedStartup->cash,
                'burn_rate'       => (float) $updatedStartup->burn_rate,
                'growth_rate'     => (float) $updatedStartup->growth_rate,
                'market_share'    => (float) $updatedStartup->market_share,
                'investor_trust'  => (int) $updatedStartup->investor_trust,
                'team_morale'     => (int) $updatedStartup->team_morale,
                'product_quality' => (int) $updatedStartup->product_quality,
                'revenue'         => (float) $updatedStartup->revenue,
            ],
            'teams' => $updatedStartup->teams->map(fn ($t) => [
                'id'               => $t->id,
                'type'             => $t->type,
                'name'             => $t->name,
                'count'            => $t->count,
                'salary_per_person'=> (float) $t->salary_per_person,
                'skill_level'      => $t->skill_level,
            ]),
            'newLog' => $updatedStartup->weeklyLogs->last() ? [
                'week'            => $updatedStartup->weeklyLogs->last()->week,
                'cash'            => (float) $updatedStartup->weeklyLogs->last()->cash,
                'burn_rate'       => (float) $updatedStartup->weeklyLogs->last()->burn_rate,
                'growth_rate'     => (float) $updatedStartup->weeklyLogs->last()->growth_rate,
                'market_share'    => (float) $updatedStartup->weeklyLogs->last()->market_share,
                'investor_trust'  => $updatedStartup->weeklyLogs->last()->investor_trust,
                'team_morale'     => $updatedStartup->weeklyLogs->last()->team_morale,
                'product_quality' => $updatedStartup->weeklyLogs->last()->product_quality,
                'revenue'         => (float) $updatedStartup->weeklyLogs->last()->revenue,
            ] : null,
            'event' => $event ? [
                'id'          => $event->id,
                'title'       => $event->title,
                'description' => $event->description,
                'type'        => $event->type,
                'week'        => $event->week,
                'effects'     => $event->effects,
            ] : null,
        ]);
    }

    /**
     * Show post-game performance analytics report.
     */
    public function report(): Response|RedirectResponse
    {
        $startup = auth()->user()?->startup;

        if (!$startup) {
            return redirect()->route('game.setup');
        }

        $startup->load(['weeklyLogs', 'events' => fn ($query) => $query->latest()->take(12)]);
        $logs = $startup->weeklyLogs->values();

        $bestShareLog = $logs->sortByDesc('market_share')->first();
        $bestCashLog = $logs->sortByDesc('cash')->first();
        $lowestCashLog = $logs->sortBy('cash')->first();

        $avgGrowth = round((float) $logs->avg('growth_rate'), 2);
        $avgBurnRate = round((float) $logs->avg('burn_rate'), 2);
        $runwayWeeks = $startup->burn_rate > 0
            ? round(max(0, (float) $startup->cash / ((float) $startup->burn_rate / 4)), 1)
            : null;

        return Inertia::render('Game/Report', [
            'startup' => [
                'name' => $startup->name,
                'status' => $startup->status,
                'week' => $startup->week,
                'cash' => (float) $startup->cash,
                'burn_rate' => (float) $startup->burn_rate,
                'growth_rate' => (float) $startup->growth_rate,
                'market_share' => (float) $startup->market_share,
                'revenue' => (float) $startup->revenue,
                'team_morale' => (int) $startup->team_morale,
                'product_quality' => (int) $startup->product_quality,
            ],
            'summary' => [
                'weeks_played' => $logs->count(),
                'avg_growth_rate' => $avgGrowth,
                'avg_burn_rate' => $avgBurnRate,
                'runway_weeks' => $runwayWeeks,
                'best_market_share' => $bestShareLog ? [
                    'week' => $bestShareLog->week,
                    'value' => (float) $bestShareLog->market_share,
                ] : null,
                'best_cash' => $bestCashLog ? [
                    'week' => $bestCashLog->week,
                    'value' => (float) $bestCashLog->cash,
                ] : null,
                'lowest_cash' => $lowestCashLog ? [
                    'week' => $lowestCashLog->week,
                    'value' => (float) $lowestCashLog->cash,
                ] : null,
            ],
            'logs' => $logs->map(fn ($log) => [
                'week' => $log->week,
                'cash' => (float) $log->cash,
                'burn_rate' => (float) $log->burn_rate,
                'growth_rate' => (float) $log->growth_rate,
                'market_share' => (float) $log->market_share,
                'revenue' => (float) $log->revenue,
                'team_morale' => $log->team_morale,
                'product_quality' => $log->product_quality,
                'decision_made' => $log->decision_made,
            ]),
            'events' => $startup->events->map(fn ($event) => [
                'id' => $event->id,
                'title' => $event->title,
                'type' => $event->type,
                'week' => $event->week,
                'description' => $event->description,
            ]),
        ]);
    }

    /**
     * Reset / start a new game.
     */
    public function newGame(): RedirectResponse
    {
        $user = auth()->user();
        $user->startup?->delete();
        return redirect()->route('game.setup');
    }
}
