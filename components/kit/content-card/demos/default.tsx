import { ContentCard } from "../index";

export default function Demo() {
  return (
    <div className="grid gap-4 p-6 sm:grid-cols-2">
      <ContentCard title="Reading skills" description="Your breakdown by skill, in percent.">
        <p className="text-sm text-muted-foreground">Static card: no hover change.</p>
      </ContentCard>
      <ContentCard interactive tabIndex={0} title="Maths skills" description="Your breakdown by skill, in percent.">
        <p className="text-sm text-muted-foreground">Interactive: shadow grows over 200ms on hover.</p>
      </ContentCard>
    </div>
  );
}
