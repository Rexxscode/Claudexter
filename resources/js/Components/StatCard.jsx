export default function StatCard({ title, value, change, icon, color = 'emerald' }) {
    const colors = {
        emerald: {
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/20',
            icon: 'text-emerald-400',
            text: 'text-emerald-400',
            gradient: 'from-emerald-500 to-cyan-500',
        },
        violet: {
            bg: 'bg-violet-500/10',
            border: 'border-violet-500/20',
            icon: 'text-violet-400',
            text: 'text-violet-400',
            gradient: 'from-violet-500 to-purple-500',
        },
        amber: {
            bg: 'bg-amber-500/10',
            border: 'border-amber-500/20',
            icon: 'text-amber-400',
            text: 'text-amber-400',
            gradient: 'from-amber-500 to-orange-500',
        },
        rose: {
            bg: 'bg-rose-500/10',
            border: 'border-rose-500/20',
            icon: 'text-rose-400',
            text: 'text-rose-400',
            gradient: 'from-rose-500 to-pink-500',
        },
        cyan: {
            bg: 'bg-cyan-500/10',
            border: 'border-cyan-500/20',
            icon: 'text-cyan-400',
            text: 'text-cyan-400',
            gradient: 'from-cyan-500 to-blue-500',
        },
        slate: {
            bg: 'bg-slate-500/10',
            border: 'border-slate-500/20',
            icon: 'text-slate-400',
            text: 'text-slate-400',
            gradient: 'from-slate-500 to-zinc-500',
        },
    };

    const c = colors[color] || colors.emerald;

    return (
        <div className={`relative overflow-hidden rounded-2xl border ${c.border} bg-slate-800/50 backdrop-blur-sm p-6 transition-all duration-300 hover:shadow-xl hover:shadow-${color}-500/10 group`}>
            {/* Background gradient effect */}
            <div className={`absolute inset-0 bg-gradient-to-br ${c.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>

            <div className="relative">
                <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl ${c.bg}`}>
                        <div className={c.icon}>{icon}</div>
                    </div>
                    {change !== undefined && (
                        <div className={`text-sm font-medium ${change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {change >= 0 ? '+' : ''}{change}%
                        </div>
                    )}
                </div>

                <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-400">{title}</p>
                    <p className="text-3xl font-bold text-white">{value}</p>
                </div>
            </div>
        </div>
    );
}
