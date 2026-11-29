import { ContentCard } from "@/components/kit/content-card";
import { StatRing } from "../index";

export default function Demo() {
  return (
    <div className="max-w-md p-6">
      <ContentCard title="Activity progress" description="Your totals for this week.">
        <div className="flex justify-between">
          <StatRing label="Total XP" value="1,240" unit="XP" progress={62} tone="warning" />
          <StatRing label="Practice time" value="45" unit="min" progress={75} tone="success" />
          <StatRing label="Success rate" value="82" unit="%" progress={82} tone="info" />
        </div>
      </ContentCard>
    </div>
  );
}
