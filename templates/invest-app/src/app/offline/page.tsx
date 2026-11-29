"use client";

import { CloudOff } from "lucide-react";
import { EmptyState } from "@/components/kit/empty-state";
import { Button } from "@/components/kit/tactile-button";
import { Screen } from "@/components/screen";

export default function OfflinePage() {
  return (
    <Screen nav={false}>
      <EmptyState icons={[CloudOff]} title="Нет сети" description="Подключитесь к интернету и обновите страницу." action={<Button onClick={() => window.location.reload()}>Обновить</Button>} />
    </Screen>
  );
}
