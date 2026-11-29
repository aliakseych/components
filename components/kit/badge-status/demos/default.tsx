import { BadgeStatus } from "../index";

export default function Demo() {
  return (
    <div className="flex flex-wrap gap-2 p-6">
      {["active", "paid", "pending", "draft", "overdue", "failed", "processing", "archived"].map((s) => (
        <BadgeStatus key={s} status={s} />
      ))}
    </div>
  );
}
