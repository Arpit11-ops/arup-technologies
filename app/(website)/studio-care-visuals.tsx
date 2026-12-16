"use client";

import { CalendarCheck, ChartNoAxesCombined, Check, Rocket } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { AnimatedList } from "@/components/community/animated-list";
import { PeakChart } from "@/components/community/peak-chart";
import styles from "./studio-sections.module.css";

const careSteps = [
  { Icon: Rocket, label: "Check the release", detail: "Pages, forms and tracking", status: "Checked" },
  { Icon: ChartNoAxesCombined, label: "Review analytics", detail: "Traffic and key actions", status: "In review" },
  { Icon: CalendarCheck, label: "Plan the next update", detail: "Fixes and improvements", status: "Planned" },
] as const;
const sampleSearch: Record<string, { data: number[]; labels: string[] }> = {
  Weekly: {
    data: [17, 22, 19, 26, 42, 34, 28],
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  },
  Monthly: {
    data: [21, 19, 22, 20, 25, 28, 27, 31, 46, 62, 49, 42, 37, 32, 39],
    labels: Array.from({ length: 15 }, (_, index) => `Day ${2 * index + 1}`),
  },
  Yearly: {
    data: [132, 143, 138, 173, 186, 167, 198, 232, 268, 314, 287, 296],
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
};

export function StudioCareVisual() {
  return (
    <div className={styles.careIllustration}>
      <div className={styles.careWindow}>
        <div className={styles.careWindowHead}><p>Release checklist</p><span>Example</span></div>
        <AnimatedList className={styles.careTrack} label="Example website care workflow">
          {careSteps.map(({ Icon, label, detail, status }) => (
            <div key={label} className={styles.careTrackRow}>
              <span className={styles.careRowIcon}><Icon size={16} aria-hidden="true" /></span>
              <div><p>{label}</p><small>{detail}</small></div>
              <span className={styles.careStatus} data-status={status}>
                {status === "Checked" && <Check size={11} aria-hidden="true" />}{status}
              </span>
            </div>
          ))}
        </AnimatedList>
      </div>
    </div>
  );
}

export function StudioSearchChart() {
  const frame = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(232);
  const [period, setPeriod] = useState("Monthly");
  const { data, labels } = sampleSearch[period];

  useEffect(() => {
    const target = frame.current;
    if (!target) return;
    const observe = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)));
    observe.observe(target);
    return () => observe.disconnect();
  }, []);

  return (
    <div className={styles.careIllustration}>
      <div ref={frame} className={styles.searchChartFrame}>
        {width > 0 && <PeakChart
          width={width}
          data={data}
          labels={labels}
          value={Math.max(...data)}
          valueSuffix=""
          title="Organic search clicks"
          caption="Peak in selected period"
          updatedText="Sample data"
          trend="none"
          accent="#ea5b2e"
          font="var(--font-satoshi), system-ui, sans-serif"
          period={period}
          onPeriodChange={setPeriod}
        />}
      </div>
    </div>
  );
}
