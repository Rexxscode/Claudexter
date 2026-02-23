import { motion } from "framer-motion";
import { router } from "@inertiajs/react";
import { Trophy, Medal, Crown, TrendingUp, Users, Target, Rocket } from "lucide-react";
import { Button } from "@/Components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/Card";
import { Badge } from "@/Components/ui/Badge";
import { cn, formatCurrency } from "@/lib/utils";

function LeaderboardItem({ startup, rank }) {
  const isTop3 = rank <= 3;

  const rankIcons = {
    1: <Crown className="h-5 w-5 text-amber-400" />,
    2: <Medal className="h-5 w-5 text-slate-300" />,
    3: <Medal className="h-5 w-5 text-amber-600" />,
  };

  const rankColors = {
    1: "from-amber-500/20 to-yellow-500/20 border-amber-500/30",
    2: "from-slate-400/20 to-slate-300/20 border-slate-400/30",
    3: "from-amber-700/20 to-amber-600/20 border-amber-600/30",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: rank * 0.04 }}
      className={cn(
        "relative overflow-hidden rounded-xl border p-4 transition-all hover:scale-[1.01]",
        isTop3 ? rankColors[rank] : "border-slate-700/50 bg-slate-800/30 hover:bg-slate-800/50"
      )}
    >
      <div className="absolute -left-1 -top-1 flex h-8 w-8 items-center justify-center rounded-br-xl rounded-tl-xl bg-slate-900">
        {rankIcons[rank] ?? <span className="text-sm font-bold text-slate-400">{rank}</span>}
      </div>

      <div className="flex items-center justify-between pl-6">
        <div>
          <h3 className="font-semibold text-white">{startup.name}</h3>
          <p className="text-sm text-slate-400">
            {startup.user_name} | Week {startup.week}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-center">
            <p className="text-xs text-slate-400">Market Share</p>
            <p className="font-semibold text-white">{Number(startup.market_share).toFixed(2)}%</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-slate-400">Revenue</p>
            <p className="font-semibold text-emerald-400">{formatCurrency(startup.revenue)}</p>
          </div>
          <Badge variant={startup.status === "won" ? "success" : "outline"}>
            {startup.status === "won" ? "Winner" : "Active"}
          </Badge>
        </div>
      </div>
    </motion.div>
  );
}

export default function Leaderboard({ topStartups = [], myStartup = null, myRank = null }) {
  const top3 = topStartups.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-yellow-500">
                <Trophy className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Leaderboard</h1>
                <p className="text-sm text-slate-400">Top startup founders</p>
              </div>
            </div>
            <Button variant="outline" onClick={() => router.visit(route("game.setup"))}>
              <Rocket className="mr-2 h-4 w-4" />
              Play Now
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12">
        {myStartup && (
          <Card className="mb-8 border-cyan-500/30 bg-cyan-500/10">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-200">Your Startup</p>
                <p className="text-lg font-semibold text-white">{myStartup.name}</p>
              </div>
              <div className="text-right space-y-1">
                <p className="text-sm text-cyan-200">Market Share</p>
                <p className="text-lg font-semibold text-white">{Number(myStartup.market_share).toFixed(2)}%</p>
                {myRank && <p className="text-xs text-cyan-100">Global Rank #{myRank}</p>}
              </div>
            </CardContent>
          </Card>
        )}

        {top3.length > 0 && (
          <div className="mb-12">
            <h2 className="mb-8 text-center text-2xl font-bold text-white">Top Founders</h2>
            <div className="flex items-end justify-center gap-4">
              {top3[1] && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="order-2">
                  <div className="relative">
                    <div className="flex h-32 w-32 items-center justify-center rounded-2xl border border-slate-400/30 bg-gradient-to-b from-slate-400/20 to-slate-800/50">
                      <span className="text-4xl">2</span>
                    </div>
                    <div className="absolute -bottom-16 left-0 right-0 text-center">
                      <p className="truncate font-semibold text-white">{top3[1].name}</p>
                      <p className="text-sm text-slate-400">{Number(top3[1].market_share).toFixed(1)}%</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {top3[0] && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="order-1">
                  <div className="relative">
                    <div className="flex h-40 w-40 items-center justify-center rounded-2xl border border-amber-500/30 bg-gradient-to-b from-amber-500/20 to-amber-800/50 shadow-lg shadow-amber-500/20">
                      <span className="text-5xl">1</span>
                    </div>
                    <div className="absolute -bottom-16 left-0 right-0 text-center">
                      <p className="truncate font-bold text-white">{top3[0].name}</p>
                      <p className="text-sm text-amber-400">{Number(top3[0].market_share).toFixed(1)}%</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {top3[2] && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="order-3">
                  <div className="relative">
                    <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-amber-600/30 bg-gradient-to-b from-amber-700/20 to-amber-800/50">
                      <span className="text-3xl">3</span>
                    </div>
                    <div className="absolute -bottom-16 left-0 right-0 text-center">
                      <p className="truncate font-semibold text-white">{top3[2].name}</p>
                      <p className="text-sm text-slate-400">{Number(top3[2].market_share).toFixed(1)}%</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        )}

        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          <Card className="bg-slate-800/30 border-slate-700/50">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/20">
                <Users className="h-6 w-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Total Players</p>
                <p className="text-2xl font-bold text-white">{topStartups.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/30 border-slate-700/50">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/20">
                <TrendingUp className="h-6 w-6 text-violet-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Total Revenue</p>
                <p className="text-2xl font-bold text-white">
                  {formatCurrency(topStartups.reduce((sum, item) => sum + (item.revenue || 0), 0))}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/30 border-slate-700/50">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/20">
                <Target className="h-6 w-6 text-cyan-400" />
              </div>
              <div>
                <p className="text-sm text-slate-400">Avg Market Share</p>
                <p className="text-2xl font-bold text-white">
                  {topStartups.length > 0
                    ? (topStartups.reduce((sum, item) => sum + (item.market_share || 0), 0) / topStartups.length).toFixed(1)
                    : 0}%
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-slate-800/30 border-slate-700/50">
          <CardHeader>
            <CardTitle>All Rankings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {topStartups.map((startup, index) => (
              <LeaderboardItem key={startup.id} startup={startup} rank={index + 1} />
            ))}

            {topStartups.length === 0 && (
              <div className="py-12 text-center">
                <Trophy className="mx-auto h-12 w-12 text-slate-600" />
                <h3 className="mt-4 text-lg font-semibold text-white">No rankings yet</h3>
                <p className="mt-2 text-slate-400">Be the first to start a startup.</p>
                <Button className="mt-6" onClick={() => router.visit(route("game.setup"))}>
                  Start Playing
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
