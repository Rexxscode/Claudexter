export default function ProgressBar({ value, max = 100, color = 'emerald', showLabel = true, size = 'md' }) {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    const colors = {
        emerald: 'bg-emerald-500',
        violet: 'bg-violet-500',
        amber: 'bg-amber-500',
        rose: 'bg-rose-500',
        cyan: 'bg-cyan-500',
    };

    const sizes = {
        sm: 'h-1.5',
        md: 'h-2.5',
        lg: 'h-4',
    };

    const c = colors[color] || colors.emerald;
    const s = sizes[size] || sizes.md;

    return (
        <div className="w-full">
            {showLabel && (
                <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-medium text-slate-300">Progress</span>
                    <span className="text-sm font-semibold text-white">{value}/{max}</span>
                </div>
            )}
            <div className={`w-full ${s} rounded-full bg-slate-700/50 overflow-hidden`}>
                <div
                    className={`${s} ${c} rounded-full transition-all duration-500 ease-out relative overflow-hidden`}
                    style={{ width: `${percentage}%` }}
                >
                    {/* Shimmer effect */}
                    <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
            </div>
        </div>
    );
}
