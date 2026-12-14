import type { Metric } from "@/content/company";
import { cn } from "@/lib/utils";
import { PendingBadge } from "./PendingBadge";
import { CountUp } from "./CountUp";

export function StatCard({ metric }: { metric: Metric }) {
  // Word values ("Pan-India") are wider than figures, so they step down a size to stay on one line.
  const long = metric.value.length > 5;
  return (
    <div className="flex min-w-0 flex-col border-r border-b border-line p-5 sm:p-6 lg:p-8">
      <dt className="order-2 mt-3 text-sm font-semibold text-navy">{metric.label}</dt>
      <dd
        className={cn(
          "order-1 flex flex-wrap items-start gap-2 font-display leading-none text-maroon",
          long ? "text-[1.875rem] sm:text-4xl lg:text-[2.5rem] xl:text-5xl" : "text-4xl sm:text-5xl lg:text-6xl",
        )}
      >
        {metric.countUp ? <CountUp value={metric.value} /> : <span className="whitespace-nowrap">{metric.value}</span>}
        <PendingBadge status={metric.status} className="mt-1" />
      </dd>
      <dd className="order-3 mt-2 text-xs leading-relaxed text-slate">{metric.detail}</dd>
    </div>
  );
}
