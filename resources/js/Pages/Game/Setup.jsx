import { useState } from "react";
import { router, useForm } from "@inertiajs/react";
import { motion } from "framer-motion";
import { Rocket, ChevronRight, Check, Zap, Shield, Mountain } from "lucide-react";
import { Button } from "@/Components/ui/Button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/Components/ui/Card";
import { Input } from "@/Components/ui/Input";
import { Label } from "@/Components/ui/Label";
import { Badge } from "@/Components/ui/Badge";
import { cn } from "@/lib/utils";

const techStacks = [
  {
    id: "laravel",
    name: "Laravel",
    icon: "LV",
    description: "PHP framework with elegant syntax",
    bonus: { growth: 5, quality: 10 },
  },
  {
    id: "nodejs",
    name: "Node.js",
    icon: "JS",
    description: "JavaScript runtime for fast development",
    bonus: { growth: 10, quality: 5 },
  },
  {
    id: "golang",
    name: "Go",
    icon: "GO",
    description: "High-performance systems language",
    bonus: { growth: 0, quality: 15 },
  },
  {
    id: "python",
    name: "Python",
    icon: "PY",
    description: "Versatile AI and data science powerhouse",
    bonus: { growth: 15, quality: 0 },
  },
  {
    id: "ruby",
    name: "Ruby",
    icon: "RB",
    description: "Developer happiness focused framework",
    bonus: { growth: 5, quality: 5 },
  },
];

const fundingSources = [
  {
    id: "bootstrapping",
    name: "Bootstrapping",
    icon: "SEED",
    description: "Fund it yourself",
    amount: "$20,000",
    color: "from-amber-500 to-orange-500",
    requirements: "No equity needed",
  },
  {
    id: "angel",
    name: "Angel Investor",
    icon: "ANG",
    description: "Seed funding from angel",
    amount: "$75,000",
    color: "from-violet-500 to-purple-500",
    requirements: "10-20% equity",
  },
  {
    id: "vc",
    name: "Venture Capital",
    icon: "VC",
    description: "Full venture backing",
    amount: "$250,000",
    color: "from-emerald-500 to-cyan-500",
    requirements: "20-30% equity",
  },
];

const difficulties = [
  {
    id: 1,
    name: "Easy",
    icon: Shield,
    description: "More forgiving gameplay",
    color: "text-emerald-400",
  },
  {
    id: 2,
    name: "Medium",
    icon: Zap,
    description: "Balanced challenge",
    color: "text-amber-400",
  },
  {
    id: 3,
    name: "Hard",
    icon: Mountain,
    description: "For experienced founders",
    color: "text-rose-400",
  },
];

export default function Setup({ existingStartup }) {
  const [step, setStep] = useState(existingStartup ? 4 : 1);
  const { data, setData, post, processing, errors, clearErrors } = useForm({
    name: "",
    tech_stack: "",
    funding_source: "",
    difficulty: 1,
  });

  const updateForm = (field, value) => {
    setData(field, value);
    clearErrors(field);
  };

  const canProceed = () => {
    if (step === 1) return data.name.length >= 3;
    if (step === 2) return Boolean(data.tech_stack);
    if (step === 3) return Boolean(data.funding_source);

    return true;
  };

  const handleSubmit = () => {
    if (!canProceed()) return;

    post(route("game.create"));
  };

  const selectedTech = techStacks.find((item) => item.id === data.tech_stack);
  const selectedFunding = fundingSources.find((item) => item.id === data.funding_source);
  const selectedDifficulty = difficulties.find((item) => item.id === data.difficulty);

  if (existingStartup) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-lg"
        >
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader className="text-center border-b border-slate-700">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500">
                <Rocket className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">Continue Your Journey?</CardTitle>
              <CardDescription>
                You have an existing startup in progress
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="rounded-xl bg-slate-700/30 p-4">
                <h3 className="text-lg font-semibold text-white">{existingStartup.name}</h3>
                <p className="text-sm text-slate-400 mt-1">Week {existingStartup.week}</p>
                <Badge
                  variant={existingStartup.status === "active" ? "success" : "warning"}
                  className="mt-2"
                >
                  {existingStartup.status === "active" ? "In Progress" : existingStartup.status}
                </Badge>
              </div>

              <div className="flex gap-3">
                <Button className="flex-1" onClick={() => router.visit(route("game.dashboard"))}>
                  Continue Game
                </Button>
                <Button variant="outline" onClick={() => router.post(route("game.new"))}>
                  New Game
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="border-b border-slate-700/50 bg-slate-900/50 backdrop-blur-xl">
        <div className="mx-auto max-w-4xl px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500">
                <Rocket className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Claudexter</h1>
                <p className="text-sm text-slate-400">Build your dream startup</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className={cn(
                    "h-2 w-8 rounded-full transition-all",
                    item <= step
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500"
                      : "bg-slate-700"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12">
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white">What is your startup name?</h2>
              <p className="mt-2 text-slate-400">Give your startup a memorable name</p>
            </div>

            <Card className="bg-slate-800 border-slate-700 max-w-md mx-auto">
              <CardContent className="p-6">
                <Label htmlFor="name" className="text-slate-200">Startup Name</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="e.g. TechNova, CloudStack"
                  value={data.name}
                  onChange={(e) => updateForm("name", e.target.value)}
                  className="mt-2"
                  maxLength={50}
                />
                <p className="mt-2 text-sm text-slate-400">{data.name.length}/50 characters</p>
                {errors.name && <p className="mt-2 text-sm text-red-400">{errors.name}</p>}
              </CardContent>
            </Card>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white">Choose your tech stack</h2>
              <p className="mt-2 text-slate-400">This affects your product quality and growth</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {techStacks.map((tech) => (
                <motion.button
                  key={tech.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => updateForm("tech_stack", tech.id)}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border p-6 text-left transition-all",
                    data.tech_stack === tech.id
                      ? "border-emerald-500 bg-emerald-500/10"
                      : "border-slate-700 bg-slate-800/50 hover:border-slate-600"
                  )}
                >
                  {data.tech_stack === tech.id && (
                    <div className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                  )}
                  <div className="text-2xl font-bold text-cyan-300">{tech.icon}</div>
                  <h3 className="mt-3 text-lg font-semibold text-white">{tech.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{tech.description}</p>
                  <div className="mt-4 flex gap-2">
                    {tech.bonus.growth > 0 && (
                      <Badge variant="success" className="text-xs">+{tech.bonus.growth}% Growth</Badge>
                    )}
                    {tech.bonus.quality > 0 && (
                      <Badge variant="violet" className="text-xs">+{tech.bonus.quality}% Quality</Badge>
                    )}
                  </div>
                </motion.button>
              ))}
            </div>
            {errors.tech_stack && <p className="text-sm text-center text-red-400">{errors.tech_stack}</p>}
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white">How will you fund your startup?</h2>
              <p className="mt-2 text-slate-400">Choose your initial funding source</p>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {fundingSources.map((funding) => (
                <motion.button
                  key={funding.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => updateForm("funding_source", funding.id)}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border p-6 text-left transition-all",
                    data.funding_source === funding.id
                      ? "border-emerald-500 bg-emerald-500/10"
                      : "border-slate-700 bg-slate-800/50 hover:border-slate-600"
                  )}
                >
                  {data.funding_source === funding.id && (
                    <div className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                  )}
                  <div className={cn("mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br", funding.color)}>
                    <span className="text-sm font-bold">{funding.icon}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{funding.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{funding.description}</p>
                  <div className="mt-4 space-y-2">
                    <p className="text-2xl font-bold text-white">{funding.amount}</p>
                    <p className="text-xs text-slate-400">{funding.requirements}</p>
                  </div>
                </motion.button>
              ))}
            </div>
            {errors.funding_source && <p className="text-sm text-center text-red-400">{errors.funding_source}</p>}
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white">Choose difficulty</h2>
              <p className="mt-2 text-slate-400">How challenging do you want the game to be?</p>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {difficulties.map((diff) => (
                <motion.button
                  key={diff.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => updateForm("difficulty", diff.id)}
                  className={cn(
                    "relative overflow-hidden rounded-2xl border p-6 text-left transition-all",
                    data.difficulty === diff.id
                      ? "border-emerald-500 bg-emerald-500/10"
                      : "border-slate-700 bg-slate-800/50 hover:border-slate-600"
                  )}
                >
                  {data.difficulty === diff.id && (
                    <div className="absolute top-3 right-3 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                  )}
                  <diff.icon className={cn("h-8 w-8 mb-3", diff.color)} />
                  <h3 className="text-lg font-semibold text-white">{diff.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{diff.description}</p>
                </motion.button>
              ))}
            </div>

            <Card className="bg-slate-800 border-slate-700 mt-8">
              <CardHeader>
                <CardTitle>Game Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-slate-400">Startup Name</span>
                  <span className="font-medium text-white">{data.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Tech Stack</span>
                  <span className="font-medium text-white">{selectedTech?.icon} {selectedTech?.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Funding</span>
                  <span className="font-medium text-white">{selectedFunding?.icon} {selectedFunding?.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Difficulty</span>
                  <span className={cn("font-medium", selectedDifficulty?.color)}>{selectedDifficulty?.name}</span>
                </div>

                {errors.difficulty && (
                  <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/30 p-3 text-sm text-red-400">
                    {errors.difficulty}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}

        <div className="mt-12 flex justify-between">
          <Button variant="ghost" onClick={() => setStep((value) => Math.max(1, value - 1))} disabled={step === 1}>
            Back
          </Button>

          {step < 4 ? (
            <Button onClick={() => setStep((value) => Math.min(4, value + 1))} disabled={!canProceed()}>
              Continue
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={!canProceed() || processing}>
              {processing ? (
                <>Starting...</>
              ) : (
                <>
                  <Rocket className="mr-2 h-4 w-4" />
                  Launch Startup
                </>
              )}
            </Button>
          )}
        </div>
      </main>
    </div>
  );
}
