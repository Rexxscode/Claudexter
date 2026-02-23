import { router } from "@inertiajs/react";
import { motion } from "framer-motion";
import { ArrowLeft, BarChart3, Calendar, Flame, Wallet } from "lucide-react";
import { Button } from "@/Components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle } from "@/Components/ui/Card";
import { Badge } from "@/Components/ui/Badge";
import { formatCurrency } from "@/lib/utils";

function SummaryCard({ title, value, subtitle, icon: Icon }) {
  return (
    <Card className="border-slate-700/50 bg-slate-800/40">
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-400">{title}</p>
            <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
            {subtitle && <p className="mt-1 text-xs text-slate-400">{subtitle}</p>}
          </div>
          <div className="rounded-lg bg-slate-700/60 p-2 text-cyan-300">
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function Report({ startup, summary, logs, events }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="border-b border-slate-700/50 bg-slate-900/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Claudexter Analytics</p>
            <h1 className="text-2xl font-bold text-white">{startup.name} Performance Report</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={() => router.visit(route("game.dashboard"))}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
            <Button onClick={() => router.post(route("game.new"))}>New Run</Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-6 py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <SummaryCard
            title="Weeks Played"
            value={summary.weeks_played}
            subtitle={`Current week: ${startup.week}`}
            icon={Calendar}
          />
          <SummaryCard
            title="Avg Growth Rate"
            value={`${summary.avg_growth_rate}%`}
            subtitle={`Current: ${startup.growth_rate.toFixed(2)}%`}
            icon={BarChart3}
          />
          <SummaryCard
            title="Avg Burn Rate"
            value={formatCurrency(summary.avg_burn_rate)}
            subtitle={`Current: ${formatCurrency(startup.burn_rate)}`}
            icon={Flame}
          />
          <SummaryCard
            title="Runway"
            value={summary.runway_weeks === null ? "Infinite" : `${summary.runway_weeks} weeks`}
            subtitle={`Cash: ${formatCurrency(startup.cash)}`}
            icon={Wallet}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="border-slate-700/50 bg-slate-800/40">
            <CardHeader>
              <CardTitle>Milestones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {summary.best_market_share && (
                <div className="rounded-lg border border-slate-700/60 bg-slate-700/20 p-3">
                  <p className="text-sm text-slate-300">Best Market Share</p>
                  <p className="text-lg font-semibold text-white">
                    {summary.best_market_share.value.toFixed(2)}% (Week {summary.best_market_share.week})
                  </p>
                </div>
              )}
              {summary.best_cash && (
                <div className="rounded-lg border border-slate-700/60 bg-slate-700/20 p-3">
                  <p className="text-sm text-slate-300">Best Cash Position</p>
                  <p className="text-lg font-semibold text-white">
                    {formatCurrency(summary.best_cash.value)} (Week {summary.best_cash.week})
                  </p>
                </div>
              )}
              {summary.lowest_cash && (
                <div className="rounded-lg border border-slate-700/60 bg-slate-700/20 p-3">
                  <p className="text-sm text-slate-300">Lowest Cash Position</p>
                  <p className="text-lg font-semibold text-white">
                    {formatCurrency(summary.lowest_cash.value)} (Week {summary.lowest_cash.week})
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-slate-700/50 bg-slate-800/40 lg:col-span-2">
            <CardHeader>
              <CardTitle>Recent Events</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {events.length === 0 && <p className="text-sm text-slate-400">No events recorded.</p>}
              {events.map((event) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-lg border border-slate-700/60 bg-slate-700/20 p-3"
                >
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-white">{event.title}</p>
                    <Badge variant={event.type === "positive" ? "success" : event.type === "critical" ? "destructive" : "warning"}>
                      {event.type}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-slate-400">Week {event.week}</p>
                  <p className="mt-2 text-sm text-slate-300">{event.description}</p>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="border-slate-700/50 bg-slate-800/40">
          <CardHeader>
            <CardTitle>Weekly Timeline</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-700/60 text-slate-400">
                  <th className="px-2 py-2">Week</th>
                  <th className="px-2 py-2">Decision</th>
                  <th className="px-2 py-2">Cash</th>
                  <th className="px-2 py-2">Growth</th>
                  <th className="px-2 py-2">Market Share</th>
                  <th className="px-2 py-2">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {logs.map((log) => (
                  <tr key={log.week} className="border-b border-slate-700/30 text-slate-200">
                    <td className="px-2 py-2">#{log.week}</td>
                    <td className="px-2 py-2">{log.decision_made || "-"}</td>
                    <td className="px-2 py-2">{formatCurrency(log.cash)}</td>
                    <td className="px-2 py-2">{log.growth_rate.toFixed(2)}%</td>
                    <td className="px-2 py-2">{log.market_share.toFixed(2)}%</td>
                    <td className="px-2 py-2">{formatCurrency(log.revenue)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
