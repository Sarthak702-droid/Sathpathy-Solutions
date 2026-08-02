import { motion, useSpring, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, ExternalLink } from "lucide-react";
import type { Project } from "../../../types";
import { cn } from "../../../lib/utils";

interface ProductFeatureCardProps {
  project: Project;
  onOpenLetsTalk?: () => void;
  className?: string;
}

export function ProductFeatureCard({
  project,
  onOpenLetsTalk,
  className,
}: ProductFeatureCardProps) {
  const springValue = useSpring(0, {
    bounce: 0.1,
    duration: 0.4,
  });

  const zIndex = useTransform(springValue, (value) => Math.floor(value * 20) + 10);
  const scale = useTransform(springValue, [0, 1], [1, 1.03]);

  return (
    <motion.div
      onMouseEnter={() => springValue.set(1)}
      onMouseLeave={() => springValue.set(0)}
      style={{
        zIndex,
        scale,
      }}
      className={cn(
        "relative flex flex-col justify-between rounded-3xl bg-[#14161F] border border-[#2A2F3D] p-8 transition-colors duration-300 hover:border-[#E8C364]/60 hover:shadow-[0_0_40px_rgba(232,195,100,0.15)]",
        className
      )}
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span
            className={cn(
              "text-xs font-bold px-3 py-1 rounded-full border",
              project.status === "Shipped"
                ? "bg-emerald-950/60 text-emerald-400 border-emerald-500/30"
                : "bg-amber-950/60 text-amber-400 border-amber-500/30"
            )}
          >
            {project.status}
          </span>
          <span className="text-xs text-slate-400 font-mono">{project.clientType}</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold text-white font-heading hover:text-[#E8C364] transition-colors">
          <Link to={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="text-xs text-slate-300 leading-relaxed">
          {project.summary}
        </p>

        <div className="p-4 rounded-xl bg-[#1A1D27] border border-[#2A2F3D] text-xs text-emerald-400 font-semibold space-y-1">
          <span className="text-[10px] text-slate-400 uppercase block font-mono">
            Quantified Impact:
          </span>
          <div>{project.impact}</div>
        </div>
      </div>

      <div className="pt-6 border-t border-[#2A2F3D] space-y-4 mt-6">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((t) => (
            <span
              key={t}
              className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#0D0E12] text-slate-300 border border-[#2A2F3D]"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link
            to={`/projects/${project.slug}`}
            className="px-4 py-2 rounded-lg bg-[#E8C364]/10 hover:bg-[#E8C364] text-[#E8C364] hover:text-black font-bold text-xs font-heading transition-colors flex items-center gap-1.5"
          >
            <span>Read Full Case Study</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          {onOpenLetsTalk ? (
            <button
              type="button"
              onClick={onOpenLetsTalk}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
            >
              <Calendar className="w-3.5 h-3.5 text-[#E8C364]" />
              <span>Request Similar Build</span>
            </button>
          ) : (
            <Link
              to={`/projects/${project.slug}`}
              className="text-xs font-bold text-[#E8C364] hover:underline flex items-center gap-1"
            >
              <span>Case Study</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default ProductFeatureCard;
