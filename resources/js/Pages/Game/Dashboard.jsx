import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Heart,
  Zap,
  Target,
  AlertTriangle,
  Star,
  Trophy,
  ChevronRight,
  X,
  XCircle,
} from "lucide-react";
import { Button } from "@/Components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/Card";
import { Badge } from "@/Components/ui/Badge";
import { cn, formatCurrency } from "@/lib/utils";

function StatCard({ title, value, icon: Icon, color = "emerald", trend }) {
  const colorClasses = {
    emerald: "from-emerald-500/20 to-cyan-500/20 border-emerald-500/30",
    violet: "from-violet-500/20 to-purple-500/20 border-violet-500/30",
    amber: "from-amber-500/20 to-orange-500/20 border-amber-500/30",
    rose: "from-rose-500/20 to-red-500/20 border-rose-500/30",
    blue: "from-blue-500/20 to-indigo-500/20 border-blue-500/30",
  };

  const iconColors = {
    emerald: "text-emerald-400",
    violet: "text-violet-400",
    amber: "text-amber-400",
    rose: "text-rose-400",
    blue: "text-blue-400",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className={cn("relative overflow-hidden rounded-2xl border bg-gradient-to-br p-6 shadow-xl", colorClasses[color])}>
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-slate-400">{title}</p>
            <p className="mt-2 text-3xl font-bold text-white">{value}</p>
            {trend && <p className="mt-2 text-sm text-slate-400">Trend: {trend}</p>}
          </div>
          <div className={cn("rounded-xl bg-slate-800/50 p-3", iconColors[color])}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function ProgressBar({ value, max = 100, color = "emerald" }) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const colors = {
    emerald: "bg-emerald-500",
    violet: "bg-violet-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
    blue: "bg-blue-500",
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-slate-400">Progress</span>
        <span className="text-slate-200">{Math.round(percentage)}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-700">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className={cn("h-full rounded-full", colors[color])}
        />
      </div>
    </div>
  );
}

function EventAlert({ event, onClose }) {
  if (!event) return null;

  const types = {
    critical: {
      bg: "bg-red-500/10 border-red-500/30",
      icon: XCircle,
      iconColor: "text-red-400",
    },
    warning: {
      bg: "bg-amber-500/10 border-amber-500/30",
      icon: AlertTriangle,
      iconColor: "text-amber-400",
    },
    positive: {
      bg: "bg-emerald-500/10 border-emerald-500/30",
      icon: Star,
      iconColor: "text-emerald-400",
    },
  };

  const style = types[event.type] ?? types.warning;
  const Icon = style.icon;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={cn("relative overflow-hidden rounded-xl border p-4 shadow-lg", style.bg)}
      >
        <div className="flex items-start gap-3">
          <Icon className={cn("mt-0.5 h-5 w-5", style.iconColor)} />
          <div className="flex-1">
            <h4 className="font-semibold text-white">{event.title}</h4>
            <p className="mt-1 text-sm text-slate-300">{event.description}</p>
            {event.effects && Object.keys(event.effects).length > 0 && (
              <div className="mt-2 flex flex-wrap gap-2">
                {Object.entries(event.effects).map(([key, value]) => (
                  <Badge key={key} variant={value > 0 ? "success" : "destructive"} className="text-xs">
                    {key.replace(/_/g, " ")}: {value > 0 ? "+" : ""}{value}
                  </Badge>
                ))}
              </div>
            )}
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

function TeamCard({ team }) {
  const typeColors = {
    engineer: "from-blue-500 to-cyan-500",
    designer: "from-pink-500 to-rose-500",
    marketing: "from-amber-500 to-orange-500",
    sales: "from-violet-500 to-purple-500",
    hr: "from-emerald-500 to-teal-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="rounded-xl border border-slate-700/50 bg-slate-800/30 p-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={cn("rounded-lg bg-gradient-to-br p-2", typeColors[team.type] ?? typeColors.engineer)}>
            <Users className="h-4 w-4 text-white" />
          </div>
          <div>
            <h4 className="font-medium text-white">{team.name}</h4>
            <p className="text-xs text-slate-400">Count: {team.count}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm font-medium text-white">{formatCurrency(team.salary_per_person * team.count)}</p>
          <p className="text-xs text-slate-400">per month</p>
        </div>
      </div>
      <div className="mt-3">
        <div className="mb-1 flex justify-between text-xs">
          <span className="text-slate-400">Skill Level</span>
          <span className="text-white">{team.skill_level}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-700">
          <div
            className={cn("h-full rounded-full bg-gradient-to-r", typeColors[team.type] ?? typeColors.engineer)}
            style={{ width: `${team.skill_level}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}

function DecisionModal({
  isOpen,
  onClose,
  onDecision,
  processing,
  teams,
  details,
  setDetails,
}) {
  const decisions = [
    {
      id: "hire_team",
      title: "Hire Team Member",
      description: "Expand capacity by hiring more people.",
      icon: Users,
      color: "blue",
    },
    {
      id: "fire_team",
      title: "Reduce Team",
      description: "Deactivate one team to reduce burn rate.",
      icon: Users,
      color: "rose",
    },
    {
      id: "launch_campaign",
      title: "Marketing Campaign",
      description: "Spend budget to drive growth and market share.",
      icon: Target,
      color: "amber",
    },
    {
      id: "pivot_product",
      title: "Pivot Product",
      description: "Reset direction to improve long-term quality.",
      icon: Zap,
      color: "violet",
    },
    {
      id: "raise_funding",
      title: "Raise Funding",
      description: "Pitch to investors and extend runway.",
      icon: DollarSign,
      color: "emerald",
    },
    {
      id: "improve_product",
      title: "Improve Product",
      description: "Spend on product quality and morale.",
      icon: Zap,
      color: "violet",
    },
    {
      id: "team_training",
      title: "Team Training",
      description: "Upskill your team and improve execution quality.",
      icon: Users,
      color: "blue",
    },
    {
      id: "optimize_costs",
      title: "Optimize Costs",
      description: "Lower salary burden with process and cost optimization.",
      icon: TrendingDown,
      color: "amber",
    },
    {
      id: "rest_week",
      title: "Rest Week",
      description: "No major action; recover team morale.",
      icon: Star,
      color: "emerald",
    },
  ];

  const getIconBg = (color) =>
    cn(
      "rounded-lg bg-gradient-to-br p-3",
      color === "blue" && "from-blue-500 to-cyan-500",
      color === "rose" && "from-rose-500 to-red-500",
      color === "amber" && "from-amber-500 to-orange-500",
      color === "violet" && "from-violet-500 to-purple-500",
      color === "emerald" && "from-emerald-500 to-cyan-500"
    );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="w-full max-w-2xl"
          >
            <Card className="border-slate-700 bg-slate-800">
              <CardHeader className="border-b border-slate-700">
                <CardTitle className="text-xl">Make a Decision</CardTitle>
                <p className="text-sm text-slate-400">Choose your action for this week.</p>
              </CardHeader>
              <CardContent className="space-y-4 p-6">
                <div className="grid gap-4">
                  {decisions.map((decision) => (
                    <div key={decision.id} className="rounded-xl border border-slate-600 bg-slate-700/30 p-4">
                      <button
                        onClick={() => onDecision(decision.id)}
                        disabled={processing}
                        className="flex w-full items-center gap-4 text-left disabled:opacity-50"
                      >
                        <div className={getIconBg(decision.color)}>
                          <decision.icon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-white">{decision.title}</h4>
                          <p className="text-sm text-slate-400">{decision.description}</p>
                        </div>
                        <ChevronRight className="h-5 w-5 text-slate-500" />
                      </button>

                      {decision.id === "hire_team" && (
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          <label className="text-xs text-slate-300">
                            Team Type
                            <select
                              className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900/60 p-2 text-sm text-white"
                              value={details.teamType}
                              onChange={(e) => setDetails((prev) => ({ ...prev, teamType: e.target.value }))}
                            >
                              <option value="engineer">Engineer</option>
                              <option value="designer">Designer</option>
                              <option value="marketing">Marketing</option>
                              <option value="sales">Sales</option>
                              <option value="hr">HR</option>
                            </select>
                          </label>
                          <label className="text-xs text-slate-300">
                            Count
                            <input
                              type="number"
                              min="1"
                              max="10"
                              className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900/60 p-2 text-sm text-white"
                              value={details.teamCount}
                              onChange={(e) => setDetails((prev) => ({ ...prev, teamCount: e.target.value }))}
                            />
                          </label>
                        </div>
                      )}

                      {decision.id === "fire_team" && (
                        <div className="mt-3">
                          <label className="text-xs text-slate-300">
                            Select Team
                            <select
                              className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900/60 p-2 text-sm text-white"
                              value={details.fireTeamId}
                              onChange={(e) => setDetails((prev) => ({ ...prev, fireTeamId: e.target.value }))}
                            >
                              {teams.length === 0 && <option value="">No active teams</option>}
                              {teams.map((team) => (
                                <option key={team.id} value={team.id}>
                                  {team.name} ({team.count})
                                </option>
                              ))}
                            </select>
                          </label>
                        </div>
                      )}

                      {decision.id === "launch_campaign" && (
                        <div className="mt-3">
                          <label className="text-xs text-slate-300">
                            Campaign Budget (USD)
                            <input
                              type="number"
                              min="1000"
                              step="500"
                              className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900/60 p-2 text-sm text-white"
                              value={details.campaignBudget}
                              onChange={(e) => setDetails((prev) => ({ ...prev, campaignBudget: e.target.value }))}
                            />
                          </label>
                        </div>
                      )}

                      {decision.id === "raise_funding" && (
                        <div className="mt-3">
                          <label className="text-xs text-slate-300">
                            Funding Type
                            <select
                              className="mt-1 w-full rounded-lg border border-slate-600 bg-slate-900/60 p-2 text-sm text-white"
                              value={details.fundingType}
                              onChange={(e) => setDetails((prev) => ({ ...prev, fundingType: e.target.value }))}
                            >
                              <option value="angel">Angel</option>
                              <option value="vc">VC</option>
                              <option value="grant">Grant</option>
                            </select>
                          </label>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-end">
                  <Button variant="ghost" onClick={onClose} disabled={processing}>
                    Close
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Dashboard({ startup, teams, weeklyLogs, recentEvents = [], auth }) {
  const [gameState, setGameState] = useState(startup);
  const [teamState, setTeamState] = useState(teams ?? []);
  const [logs, setLogs] = useState(weeklyLogs ?? []);
  const [events, setEvents] = useState(recentEvents ?? []);
  const [activeEvent, setActiveEvent] = useState((recentEvents ?? [])[0] ?? null);
  const [showDecision, setShowDecision] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [details, setDetails] = useState({
    teamType: "engineer",
    teamCount: 1,
    fireTeamId: teams?.[0]?.id ? String(teams[0].id) : "",
    campaignBudget: 5000,
    fundingType: "angel",
  });

  useEffect(() => {
    if (teamState.length > 0 && !teamState.some((team) => String(team.id) === String(details.fireTeamId))) {
      setDetails((prev) => ({ ...prev, fireTeamId: String(teamState[0].id) }));
    }
  }, [teamState, details.fireTeamId]);

  const buildDetailsPayload = (decisionType) => {
    if (decisionType === "hire_team") {
      return {
        type: details.teamType,
        count: Math.max(1, Number(details.teamCount) || 1),
      };
    }

    if (decisionType === "fire_team") {
      return details.fireTeamId ? { team_id: Number(details.fireTeamId) } : {};
    }

    if (decisionType === "launch_campaign") {
      return {
        budget: Math.max(1000, Number(details.campaignBudget) || 5000),
      };
    }

    if (decisionType === "raise_funding") {
      return {
        funding_type: details.fundingType,
      };
    }

    return {};
  };

  const handleDecision = async (decisionType) => {
    setProcessing(true);
    setError("");

    try {
      const response = await window.axios.post(route("game.decision"), {
        decision: decisionType,
        details: buildDetailsPayload(decisionType),
      });

      const payload = response.data;

      if (payload.startup) {
        setGameState(payload.startup);
      }

      if (payload.teams) {
        setTeamState(payload.teams);
      }

      if (payload.newLog) {
        setLogs((prev) => {
          const withoutSameWeek = prev.filter((log) => log.week !== payload.newLog.week);
          return [...withoutSameWeek, payload.newLog];
        });
      }

      if (payload.event) {
        setActiveEvent(payload.event);
        setEvents((prev) => {
          const rest = prev.filter((event) => event.id !== payload.event.id);
          return [payload.event, ...rest].slice(0, 5);
        });
      }
    } catch (requestError) {
      setError(requestError.response?.data?.error || "Failed to process your decision.");
    } finally {
      setProcessing(false);
      setShowDecision(false);
    }
  };

  const isGameOver = gameState.status === "game_over";
  const isWon = gameState.status === "won";
  const winProgress = Math.min(100, (gameState.market_share / 60) * 100);
  const weeklyBurn = gameState.burn_rate / 4;
  const runwayWeeks = weeklyBurn > 0 ? Math.max(0, gameState.cash / weeklyBurn) : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-2xl font-bold text-transparent">
                {gameState.name}
              </h1>
              <p className="text-sm text-slate-400">
                Week {gameState.week} | {gameState.tech_stack.toUpperCase()} | {gameState.funding_source.toUpperCase()}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant={gameState.difficulty === 1 ? "success" : gameState.difficulty === 2 ? "warning" : "destructive"}>
                {gameState.difficulty === 1 ? "Easy" : gameState.difficulty === 2 ? "Medium" : "Hard"}
              </Badge>
              {auth?.user && (
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500">
                  <span className="text-sm font-medium text-white">{auth.user.name.charAt(0).toUpperCase()}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {(isGameOver || isWon) && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "mb-8 rounded-2xl border p-6 text-center",
              isWon
                ? "border-emerald-500/30 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20"
                : "border-rose-500/30 bg-gradient-to-r from-rose-500/20 to-red-500/20"
            )}
          >
            {isWon ? (
              <>
                <Trophy className="mx-auto h-12 w-12 text-amber-400" />
                <h2 className="mt-4 text-2xl font-bold text-white">Congratulations</h2>
                <p className="mt-2 text-slate-300">
                  You reached {Number(gameState.market_share).toFixed(1)}% market share and won.
                </p>
              </>
            ) : (
              <>
                <XCircle className="mx-auto h-12 w-12 text-rose-400" />
                <h2 className="mt-4 text-2xl font-bold text-white">Game Over</h2>
                <p className="mt-2 text-slate-300">Your startup ran out of cash.</p>
              </>
            )}
            <Button className="mt-6" onClick={() => router.post(route("game.new"))}>
              Start New Game
            </Button>
          </motion.div>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
          </div>
        )}

        {activeEvent && !isGameOver && !isWon && (
          <div className="mb-6">
            <EventAlert event={activeEvent} onClose={() => setActiveEvent(null)} />
          </div>
        )}

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Cash" value={formatCurrency(gameState.cash)} icon={DollarSign} color="emerald" />
          <StatCard title="Burn Rate" value={formatCurrency(gameState.burn_rate)} icon={TrendingDown} color="rose" />
          <StatCard title="Growth Rate" value={`${Number(gameState.growth_rate).toFixed(2)}%`} icon={TrendingUp} color="violet" />
          <StatCard title="Market Share" value={`${Number(gameState.market_share).toFixed(2)}%`} icon={Target} color="blue" />
        </div>

        <Card className="mb-8 border-slate-700/50 bg-slate-800/30">
          <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
            <div>
              <p className="text-sm text-slate-400">Estimated Runway</p>
              <p className="text-xl font-semibold text-white">
                {runwayWeeks === null ? "Infinite" : `${runwayWeeks.toFixed(1)} weeks`}
              </p>
            </div>
            <Button variant="outline" onClick={() => router.visit(route("game.report"))}>
              View Performance Report
            </Button>
          </CardContent>
        </Card>

        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-slate-700/50 bg-slate-800/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Investor Trust</span>
                <Heart className="h-4 w-4 text-rose-400" />
              </div>
              <p className="mt-2 text-xl font-bold text-white">{gameState.investor_trust}%</p>
              <ProgressBar value={gameState.investor_trust} color="rose" />
            </CardContent>
          </Card>

          <Card className="border-slate-700/50 bg-slate-800/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Team Morale</span>
                <Users className="h-4 w-4 text-amber-400" />
              </div>
              <p className="mt-2 text-xl font-bold text-white">{gameState.team_morale}%</p>
              <ProgressBar value={gameState.team_morale} color="amber" />
            </CardContent>
          </Card>

          <Card className="border-slate-700/50 bg-slate-800/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Product Quality</span>
                <Zap className="h-4 w-4 text-violet-400" />
              </div>
              <p className="mt-2 text-xl font-bold text-white">{gameState.product_quality}%</p>
              <ProgressBar value={gameState.product_quality} color="violet" />
            </CardContent>
          </Card>

          <Card className="border-slate-700/50 bg-slate-800/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Revenue</span>
                <DollarSign className="h-4 w-4 text-emerald-400" />
              </div>
              <p className="mt-2 text-xl font-bold text-white">{formatCurrency(gameState.revenue)}</p>
              <ProgressBar value={Math.min(gameState.revenue / 1000, 100)} color="emerald" />
            </CardContent>
          </Card>
        </div>

        {!isGameOver && !isWon && (
          <Card className="mb-8 border-slate-700/50 bg-slate-800/30">
            <CardContent className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white">Progress to Unicorn</h3>
                  <p className="text-sm text-slate-400">Reach 60% market share to win.</p>
                </div>
                <Badge variant="violet" className="px-4 py-1 text-lg">
                  {Number(gameState.market_share).toFixed(1)}% / 60%
                </Badge>
              </div>
              <div className="h-4 overflow-hidden rounded-full bg-slate-700">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${winProgress}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 via-purple-500 to-cyan-500"
                />
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="border-slate-700/50 bg-slate-800/30">
              <CardHeader className="border-b border-slate-700/50">
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-emerald-400" />
                  Your Team
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  {teamState.map((team) => (
                    <TeamCard key={team.id} team={team} />
                  ))}
                </div>
                {teamState.length === 0 && (
                  <p className="rounded-lg border border-slate-700/50 bg-slate-700/20 p-3 text-sm text-slate-300">
                    No active team. Hire team members on the next decision.
                  </p>
                )}
                <div className="mt-6 flex items-center justify-between border-t border-slate-700/50 pt-4">
                  <span className="text-sm text-slate-400">Total Monthly Cost</span>
                  <span className="text-lg font-bold text-white">
                    {formatCurrency(teamState.reduce((sum, team) => sum + team.salary_per_person * team.count, 0))}
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border-slate-700/50 bg-slate-800/30">
              <CardHeader className="border-b border-slate-700/50">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-cyan-400" />
                  Recent History
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                <div className="max-h-80 space-y-3 overflow-y-auto">
                  {logs.slice(-5).reverse().map((log, index) => (
                    <motion.div
                      key={log.week}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="rounded-lg border border-slate-700/50 bg-slate-700/20 p-3"
                    >
                      <div className="flex items-center justify-between">
                        <Badge variant="outline">Week {log.week}</Badge>
                        <span className="text-sm font-medium text-white">{formatCurrency(log.cash)}</span>
                      </div>
                      <div className="mt-2 flex gap-4 text-xs text-slate-400">
                        <span>Growth: {Number(log.growth_rate).toFixed(2)}%</span>
                        <span>Share: {Number(log.market_share).toFixed(2)}%</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-slate-700/50 bg-slate-800/30">
              <CardHeader className="border-b border-slate-700/50">
                <CardTitle className="text-base">Recent Events</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 p-4">
                {events.length === 0 && <p className="text-sm text-slate-400">No events yet.</p>}
                {events.map((event) => (
                  <div key={event.id} className="rounded-lg border border-slate-700/50 bg-slate-700/20 p-3">
                    <p className="text-sm font-medium text-white">{event.title}</p>
                    <p className="mt-1 text-xs text-slate-400">Week {event.week}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {!isGameOver && !isWon && (
          <div className="mt-8 flex justify-center">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button size="xl" className="text-lg" onClick={() => setShowDecision(true)}>
                <Zap className="mr-2 h-5 w-5" />
                Next Week
              </Button>
            </motion.div>
          </div>
        )}
      </main>

      <DecisionModal
        isOpen={showDecision}
        onClose={() => setShowDecision(false)}
        onDecision={handleDecision}
        processing={processing}
        teams={teamState}
        details={details}
        setDetails={setDetails}
      />
    </div>
  );
}
