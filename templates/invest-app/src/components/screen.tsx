import type { ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { ErrorState } from "@/components/kit/error-state";
import { LoadingState } from "@/components/kit/loading-state";
import { Button } from "@/components/kit/tactile-button";
import { readNavStack } from "@/components/nav-depth";
import type { ApiState } from "@/lib/use-api";
import { useRouter, useSearchParams } from "@/shims/router";

/** Page body: one column, room for the bottom navigation. */
export function Screen({ children, nav = true }: { children: ReactNode; nav?: boolean }) {
  return <main className={nav ? "flex flex-1 flex-col gap-6 p-4 pb-24" : "flex flex-1 flex-col gap-6 p-4"}>{children}</main>;
}

/** Link back to the real previous screen, or to the fallback when the app was opened on this page. */
export function BackLink({ fallback, label = "Назад" }: { fallback: string; label?: string }) {
  const router = useRouter();
  return (
    <Button variant="ghost" size="sm" className="-ml-3 self-start" onClick={() => (readNavStack().length > 1 ? router.back() : router.push(fallback))}>
      <ChevronLeft />
      {label}
    </Button>
  );
}

type Status = ApiState<unknown>["status"];

/** Preview switch: `?state=loading` or `?state=error` forces those states on any data screen. */
export function useScreenStatus(status: Status): Status {
  const forced = useSearchParams().get("state");
  return forced === "loading" || forced === "error" ? forced : status;
}

/** Shows the loading or error state of a request, otherwise the screen. */
export function Gate({ status, variant = "list", children }: { status: Status; variant?: "list" | "card"; children: ReactNode }) {
  const router = useRouter();
  const shown = useScreenStatus(status);
  if (shown === "loading") return <LoadingState variant={variant} />;
  if (shown === "error") {
    return <ErrorState title="Не удалось загрузить данные" description="Проверьте соединение и попробуйте ещё раз." action={<Button variant="secondary" onClick={() => router.refresh()}>Повторить</Button>} />;
  }
  return <>{children}</>;
}
