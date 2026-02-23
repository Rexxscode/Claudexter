export default function EventAlert({ event, onClose }) {
    if (!event) return null;

    const types = {
        critical: {
            bg: 'bg-rose-500/10',
            border: 'border-rose-500/30',
            icon: 'text-rose-400',
            iconBg: 'bg-rose-500/20',
            title: 'text-rose-400',
        },
        warning: {
            bg: 'bg-amber-500/10',
            border: 'border-amber-500/30',
            icon: 'text-amber-400',
            iconBg: 'bg-amber-500/20',
            title: 'text-amber-400',
        },
        positive: {
            bg: 'bg-emerald-500/10',
            border: 'border-emerald-500/30',
            icon: 'text-emerald-400',
            iconBg: 'bg-emerald-500/20',
            title: 'text-emerald-400',
        },
    };

    const t = types[event.type] || types.warning;

    const getEffectIcon = (effect) => {
        if (effect.includes('cash') || effect.includes('investor_trust')) {
            return <span className="text-emerald-400">+</span>;
        }
        return <span className="text-rose-400">-</span>;
    };

    const formatEffect = (effect) => {
        if (typeof effect === 'number') {
            return effect > 0 ? `+${effect}` : effect;
        }
        return effect;
    };

    return (
        <div className={`fixed top-4 right-4 z-50 max-w-md animate-slide-in`}>
            <div className={`rounded-2xl border ${t.border} ${t.bg} backdrop-blur-xl p-5 shadow-2xl shadow-black/30`}>
                <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 p-2.5 rounded-xl ${t.iconBg}`}>
                        {event.type === 'critical' && (
                            <svg className={`w-6 h-6 ${t.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                        )}
                        {event.type === 'warning' && (
                            <svg className={`w-6 h-6 ${t.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        )}
                        {event.type === 'positive' && (
                            <svg className={`w-6 h-6 ${t.icon}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        )}
                    </div>

                    <div className="flex-1 min-w-0">
                        <h4 className={`text-lg font-bold ${t.title}`}>{event.title}</h4>
                        <p className="mt-1 text-sm text-slate-300">{event.description}</p>

                        {event.effects && Object.keys(event.effects).length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-2">
                                {Object.entries(event.effects).map(([key, value]) => (
                                    <span
                                        key={key}
                                        className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${
                                            value > 0
                                                ? 'bg-emerald-500/20 text-emerald-400'
                                                : 'bg-rose-500/20 text-rose-400'
                                        }`}
                                    >
                                        {key.replace('_', ' ')}: {formatEffect(value)}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {onClose && (
                        <button
                            onClick={onClose}
                            className="flex-shrink-0 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/50 transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
