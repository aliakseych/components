import { CircleHelp, FolderOpen, Plus, Rocket } from "lucide-react";
import { Button } from "@/components/kit/tactile-button";
import { ContentCard } from "@/components/kit/content-card";
import { EmptyState } from "../index";

export default function Demo() {
  return (
    <div className="max-w-xl p-6">
      <ContentCard title="Projects" description="Everything your team is working on.">
        <EmptyState
          icons={[FolderOpen, CircleHelp, Rocket]}
          title="No projects yet"
          description="Create your first project to start tracking work."
          action={
            <Button variant="secondary">
              <Plus /> New project
            </Button>
          }
        />
      </ContentCard>
    </div>
  );
}
