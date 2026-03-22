import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PredictionResponse } from "@shared/routes";
import type { FieldAnalysis, RiskStatus } from "@/lib/valueRanges";

interface ResultCardProps {
  result: PredictionResponse | null;
  loading: boolean;
  onReset: () => void;
  inputAnalysis?: FieldAnalysis[];
}

const statusConfig: Record<RiskStatus, { label: string; badge: string; dot: string }> = {
  normal: {
    label: 'Normal',
    badge: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    dot: 'bg-emerald-400',
  },
  medium: {
    label: 'Medium',
    badge: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
    dot: 'bg-yellow-400',
  },
  high: {
    label: 'High',
    badge: 'bg-orange-500/10 border-orange-500/20 text-orange-400',
    dot: 'bg-orange-400',
  },
  critical: {
    label: 'Critical',
    badge: 'bg-red-500/10 border-red-500/20 text-red-400',
    dot: 'bg-red-400',
  },
};

export function ResultCard({ result, loading, onReset, inputAnalysis }: ResultCardProps) {
  if (loading) {
    return (
      <div className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center min-h-[300px] text-center">
        <div className="relative w-20 h-20 mb-6">
          <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-t-primary border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Analyzing Data...</h3>
        <p className="text-muted-foreground">Running ML prediction model</p>
      </div>
    );
  }

  if (!result) return null;

  const isRisk = result.prediction.toLowerCase().includes("positive") ||
    result.prediction.toLowerCase().includes("detected") ||
    result.prediction.toLowerCase().includes("risk") ||
    result.riskLevel === "High";

  const confidenceVal = parseFloat(result.confidence);

  const overallRiskStatus: RiskStatus =
    result.riskLevel === "High" ? "high" :
    result.riskLevel === "Medium" ? "medium" : "normal";

  const statusColor = isRisk ? "text-red-400" : "text-emerald-400";
  const statusBg = isRisk ? "bg-red-500/10 border-red-500/20" : "bg-emerald-500/10 border-emerald-500/20";
  const Icon = isRisk ? AlertCircle : CheckCircle2;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-2xl overflow-hidden border border-white/10"
      >
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-display font-semibold text-white">Analysis Result</h3>
            <span
              data-testid="status-risk-level"
              className={cn("px-4 py-1.5 rounded-full text-sm font-medium border", statusBg, statusColor)}
            >
              {result.riskLevel} Risk
            </span>
          </div>

          <div className="flex flex-col md:flex-row gap-6 items-center justify-center mb-6">
            <div className={cn("relative flex items-center justify-center w-24 h-24 rounded-full border-4 shrink-0", isRisk ? "border-red-500/20 bg-red-500/5" : "border-emerald-500/20 bg-emerald-500/5")}>
              <Icon className={cn("w-12 h-12", statusColor)} />
            </div>

            <div className="text-center md:text-left">
              <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Prediction</div>
              <div className={cn("text-2xl font-display font-bold mb-1.5 leading-tight", statusColor)} data-testid="text-prediction">
                {result.prediction}
              </div>
              <p className="text-muted-foreground text-sm max-w-sm">{result.details || "Our advanced analysis has processed your health metrics."}</p>
            </div>
          </div>

          {/* Confidence Bar */}
          <div className="bg-black/20 rounded-xl p-5 mb-6 relative overflow-hidden group">
            <motion.div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" initial={false} />
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-medium text-muted-foreground">Analysis Confidence</span>
              <span className="text-xl font-bold text-white" data-testid="text-confidence">{result.confidence}</span>
            </div>
            <div className="h-2.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: result.confidence }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className={cn("h-full rounded-full", isRisk ? "bg-gradient-to-r from-red-600 to-red-400" : "bg-gradient-to-r from-emerald-600 to-emerald-400")}
              />
            </div>
          </div>

          {/* Input Values Breakdown */}
          {inputAnalysis && inputAnalysis.length > 0 && (
            <div className="mb-6">
              <h4 className="text-sm font-semibold text-white/70 uppercase tracking-wider mb-3">Input Values Analysis</h4>
              <div className="space-y-2">
                {inputAnalysis.map((field) => {
                  const cfg = statusConfig[field.status];
                  return (
                    <motion.div
                      key={field.label}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white/3 border border-white/6 group relative"
                      title={field.range}
                      data-testid={`field-analysis-${field.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={cn("w-2 h-2 rounded-full shrink-0", cfg.dot)} />
                        <span className="text-sm text-white/70 truncate">{field.label}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-sm font-mono font-medium text-white">{field.value}</span>
                        <span className={cn("text-xs px-2 py-0.5 rounded-full border font-medium", cfg.badge)}>
                          {cfg.label}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">Hover each row to see reference ranges</p>
            </div>
          )}

          <button
            onClick={onReset}
            data-testid="button-reset"
            className="w-full py-3.5 rounded-xl font-semibold bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/10"
          >
            Run Another Analysis
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
