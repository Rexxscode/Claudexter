import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

export default function GrowthChart({ data, dataKey = 'cash', title = 'Cash Over Time' }) {
    const formatValue = (value) => {
        if (dataKey === 'cash' || dataKey === 'revenue' || dataKey === 'burn_rate') {
            return `$${(value / 1000).toFixed(1)}k`;
        }
        return value?.toFixed(1);
    };

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-3 shadow-xl">
                    <p className="text-sm font-medium text-slate-300">Week {label}</p>
                    <p className="text-lg font-bold text-white">
                        {dataKey === 'cash' || dataKey === 'revenue' || dataKey === 'burn_rate'
                            ? `$${payload[0].value.toLocaleString()}`
                            : `${payload[0].value?.toFixed(1)}%`
                        }
                    </p>
                </div>
            );
        }
        return null;
    };

    const getColor = () => {
        switch (dataKey) {
            case 'cash': return '#10b981';
            case 'growth_rate': return '#3b82f6';
            case 'market_share': return '#8b5cf6';
            case 'burn_rate': return '#f59e0b';
            case 'revenue': return '#06b6d4';
            default: return '#10b981';
        }
    };

    const color = getColor();

    return (
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id={`gradient-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={color} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                        <XAxis
                            dataKey="week"
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={formatValue}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Area
                            type="monotone"
                            dataKey={dataKey}
                            stroke={color}
                            strokeWidth={2}
                            fill={`url(#gradient-${dataKey})`}
                            dot={false}
                            activeDot={{ r: 4, fill: color, stroke: '#1e293b', strokeWidth: 2 }}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
