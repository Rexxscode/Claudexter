import { useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function DecisionModal({ isOpen, onClose, onSubmit, processing, decision }) {
    const [formData, setFormData] = useState({});
    const [step, setStep] = useState(1);

    if (!isOpen) return null;

    const decisions = {
        hire_team: {
            title: 'Hire Team Member',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
            ),
            color: 'emerald',
            description: 'Expand your team with new talent',
            fields: [
                { name: 'type', type: 'select', label: 'Role', options: [
                    { value: 'engineer', label: 'Engineer ($8,000/mo)' },
                    { value: 'designer', label: 'Designer ($6,000/mo)' },
                    { value: 'marketing', label: 'Marketing ($5,000/mo)' },
                    { value: 'sales', label: 'Sales ($5,500/mo)' },
                ]},
                { name: 'count', type: 'number', label: 'Number of people', min: 1, max: 5 },
            ],
            cost: 'Monthly salary based on role',
        },
        fire_team: {
            title: 'Fire Team Member',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7a4 4 0 11-8 0 4 4 0 018 0zM9 14a6 6 0 00-6 6v1h12v-1a6 6 0 00-6-6zM21 12h-6" />
                </svg>
            ),
            color: 'rose',
            description: 'Reduce team size to lower burn rate',
            fields: [],
            cost: 'Reduces burn rate, damages morale',
        },
        pivot_product: {
            title: 'Pivot Product',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
            ),
            color: 'violet',
            description: 'Change your product direction',
            fields: [],
            cost: '$15,000 × difficulty',
            effect: 'Quality +20%, Morale -5%',
        },
        launch_campaign: {
            title: 'Launch Marketing Campaign',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                </svg>
            ),
            color: 'amber',
            description: 'Run ads to increase market share',
            fields: [
                { name: 'budget', type: 'select', label: 'Campaign Budget', options: [
                    { value: 5000, label: 'Small ($5,000)' },
                    { value: 10000, label: 'Medium ($10,000)' },
                    { value: 20000, label: 'Large ($20,000)' },
                    { value: 50000, label: 'Massive ($50,000)' },
                ]},
            ],
            cost: 'Based on budget selected',
        },
        raise_funding: {
            title: 'Raise Funding',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            color: 'cyan',
            description: 'Seek investment from investors',
            fields: [
                { name: 'funding_type', type: 'select', label: 'Funding Type', options: [
                    { value: 'angel', label: 'Angel Investor ($50-75k)' },
                    { value: 'vc', label: 'VC Firm ($200-300k)' },
                    { value: 'grant', label: 'Tech Grant ($20-30k)' },
                ]},
            ],
            cost: 'VC requires 60+ investor trust',
        },
        improve_product: {
            title: 'Improve Product',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
            ),
            color: 'violet',
            description: 'Invest in product quality',
            fields: [],
            cost: '$8,000',
            effect: 'Quality +10%, Morale +5%',
        },
        rest_week: {
            title: 'Rest Week',
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
            ),
            color: 'slate',
            description: 'Take a week off to recharge',
            fields: [],
            cost: 'No cost',
            effect: 'Morale +8%',
        },
    };

    const currentDecision = decisions[decision];
    if (!currentDecision) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(decision, formData);
    };

    const handleChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal */}
            <div className="relative w-full max-w-lg bg-slate-800 rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden animate-scale-in">
                {/* Header */}
                <div className={`px-6 py-4 border-b border-slate-700/50 bg-gradient-to-r from-${currentDecision.color}-500/10 to-transparent`}>
                    <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-xl bg-${currentDecision.color}-500/20 text-${currentDecision.color}-400`}>
                            {currentDecision.icon}
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-white">{currentDecision.title}</h3>
                            <p className="text-sm text-slate-400">{currentDecision.description}</p>
                        </div>
                    </div>
                </div>

                {/* Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                    {currentDecision.fields.length > 0 ? (
                        currentDecision.fields.map((field) => (
                            <div key={field.name}>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    {field.label}
                                </label>
                                {field.type === 'select' ? (
                                    <select
                                        value={formData[field.name] || ''}
                                        onChange={(e) => handleChange(field.name, e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                                    >
                                        <option value="">Select {field.label}</option>
                                        {field.options.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <input
                                        type={field.type}
                                        min={field.min}
                                        max={field.max}
                                        value={formData[field.name] || ''}
                                        onChange={(e) => handleChange(field.name, e.target.value)}
                                        className="w-full px-4 py-3 bg-slate-900/50 border border-slate-700/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all"
                                    />
                                )}
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-8">
                            <p className="text-slate-300 mb-4">{currentDecision.description}</p>
                            <div className="inline-flex flex-col gap-2 px-4 py-3 rounded-xl bg-slate-900/50 border border-slate-700/50">
                                <span className="text-sm text-slate-400">Cost: <span className="text-white font-medium">{currentDecision.cost}</span></span>
                                {currentDecision.effect && (
                                    <span className="text-sm text-slate-400">Effect: <span className="text-emerald-400 font-medium">{currentDecision.effect}</span></span>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3 pt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 px-4 py-3 text-slate-300 font-medium bg-slate-700/50 hover:bg-slate-700 border border-slate-600/50 rounded-xl transition-all duration-200"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={processing}
                            className={`flex-1 px-4 py-3 font-bold text-white bg-gradient-to-r from-${currentDecision.color}-500 to-${currentDecision.color}-600 hover:from-${currentDecision.color}-600 hover:to-${currentDecision.color}-700 rounded-xl transition-all duration-200 shadow-lg shadow-${currentDecision.color}-500/25 disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                            {processing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Processing...
                                </span>
                            ) : (
                                'Confirm Decision'
                            )}
                        </button>
                    </div>
                </form>
            </div>

            <style>{`
                @keyframes scale-in {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-scale-in {
                    animation: scale-in 0.2s ease-out forwards;
                }
            `}</style>
        </div>
    );
}
