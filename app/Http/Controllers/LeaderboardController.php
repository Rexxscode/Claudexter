<?php

namespace App\Http\Controllers;

use App\Models\Startup;
use Inertia\Inertia;
use Inertia\Response;

class LeaderboardController extends Controller
{
    public function index(): Response
    {
        $user = auth()->user();

        $leaderboardQuery = Startup::with('user')
            ->whereIn('status', ['active', 'won'])
            ->orderByDesc('market_share');

        $allRankedIds = (clone $leaderboardQuery)
            ->orderByDesc('week')
            ->pluck('id')
            ->values();

        $topStartups = (clone $leaderboardQuery)
            ->orderByDesc('week')
            ->limit(50)
            ->get()
            ->map(fn ($s) => [
                'id'           => $s->id,
                'name'         => $s->name,
                'user_name'    => $s->user->name,
                'status'       => $s->status,
                'week'         => $s->week,
                'market_share' => (float) $s->market_share,
                'cash'         => (float) $s->cash,
                'revenue'      => (float) $s->revenue,
                'tech_stack'   => $s->tech_stack,
                'funding'      => $s->funding_source,
                'difficulty'   => $s->difficulty,
            ]);

        $myStartup = $user?->startup;
        $myRank = null;
        if ($myStartup) {
            $position = $allRankedIds->search($myStartup->id);
            $myRank = $position === false ? null : $position + 1;
        }

        return Inertia::render('Leaderboard', [
            'topStartups' => $topStartups,
            'myRank' => $myRank,
            'myStartup'   => $myStartup ? [
                'name'         => $myStartup->name,
                'market_share' => (float) $myStartup->market_share,
                'week'         => $myStartup->week,
                'status'       => $myStartup->status,
            ] : null,
        ]);
    }
}
