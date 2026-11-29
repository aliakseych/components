import { Section } from "../index";

export default function Demo() {
  return (
    <div className="p-6">
      <Section title="Recent activity" description="The last few things that changed." action={{ label: "View all", href: "#" }}>
        <div className="rounded-xl border bg-card p-5 text-sm text-muted-foreground shadow-sm">Section content goes here.</div>
      </Section>
    </div>
  );
}
