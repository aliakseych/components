import { Stat } from "../index";

export default function Demo() {
  return (
    <div className="grid gap-4 p-6 sm:grid-cols-3">
      <Stat label="Open tasks" value="24" />
      <Stat label="Completed this week" value="18" delta="6 more than last week" trend="up" />
      <Stat label="Overdue" value="3" delta="2 more than last week" trend="down" />
    </div>
  );
}
