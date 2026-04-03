"use client";
import { useState } from "react";

export default function StrengthConditioningPage() {
  const [sport, setSport] = useState("");
  const [position, setPosition] = useState("");
  const [experience, setExperience] = useState("");
  const [gymAccess, setGymAccess] = useState("");
  const [trainingDays, setTrainingDays] = useState("");
  const [currentMaxes, setCurrentMaxes] = useState("");
  const [weakPoints, setWeakPoints] = useState("");
  const [injuryLimitations, setInjuryLimitations] = useState("");
  const [equipment, setEquipment] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sport, position, experience, gymAccess, trainingDays, currentMaxes, weakPoints, injuryLimitations, equipment }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(25, 95%, 53%)" }}>
            AI Strength & Conditioning Program Generator
          </h1>
          <p className="text-gray-400 text-lg">
            Generate a sport-specific strength and conditioning program with exercise selection, sets/reps, RPE targets, and energy system integration.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 mb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Sport *</label>
              <input type="text" required value={sport} onChange={(e) => setSport(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="e.g. American football, tennis, MMA..." />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Primary Position</label>
              <input type="text" value={position} onChange={(e) => setPosition(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="e.g. Defensive end, libero, fly-half..." />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Training Experience</label>
              <select value={experience} onChange={(e) => setExperience(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors">
                <option value="">Select experience...</option>
                <option>Beginner (under 1 year)</option>
                <option>Intermediate (1-3 years)</option>
                <option>Advanced (3-5 years)</option>
                <option>Very Advanced (5+ years structured training)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Training Days per Week *</label>
              <select required value={trainingDays} onChange={(e) => setTrainingDays(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors">
                <option value="">Select days...</option>
                <option>2 days/week</option>
                <option>3 days/week</option>
                <option>4 days/week</option>
                <option>5 days/week</option>
                <option>6 days/week</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Current Maxes / Performance Levels</label>
            <textarea value={currentMaxes} onChange={(e) => setCurrentMaxes(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
              rows={2} placeholder="e.g. Squat: 315lbs, Deadlift: 405lbs, Bench: 225lbs, or V02 max: 52 ml/kg/min..." />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Weak Points to Address</label>
            <input type="text" value={weakPoints} onChange={(e) => setWeakPoints(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="e.g. Posterior chain, grip strength, single-leg stability, lockout strength..." />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Gym Access</label>
              <select value={gymAccess} onChange={(e) => setGymAccess(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500 transition-colors">
                <option value="">Select access...</option>
                <option>Full commercial gym</option>
                <option>Powerlifting/Olympic weightlifting gym</option>
                <option>Home gym (barbell + rack)</option>
                <option>Minimal equipment (dumbbells + bands)</option>
                <option>Bodyweight only</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Equipment Available</label>
              <input type="text" value={equipment} onChange={(e) => setEquipment(e.target.value)}
                className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
                placeholder="e.g. Squat rack, trap bar, kettlebells, sled..." />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Injury Limitations</label>
            <input type="text" value={injuryLimitations} onChange={(e) => setInjuryLimitations(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 transition-colors"
              placeholder="e.g. Previous shoulder surgery, chronic knee issues, lower back pain — or: None" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: "hsl(25, 95%, 48%)" }}>
            {loading ? "Generating S&C Program..." : "Generate Strength & Conditioning Program"}
          </button>
        </form>

        {error && (
          <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-xl text-red-300 text-sm">{error}</div>
        )}

        {output && (
          <div className="bg-gray-800/40 border border-gray-700 rounded-2xl p-6 md:p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-200">Your S&C Program</h2>
              <span className="text-xs text-gray-500">AI Generated</span>
            </div>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}

        <p className="mt-8 text-center text-gray-600 text-xs">
          Programs are general guidance. Consult a certified strength & conditioning specialist for personalized programming, especially with injury history.
        </p>
      </div>
    </div>
  );
}
