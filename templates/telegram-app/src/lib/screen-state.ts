import { useRouter } from "@/lib/router";

/** Preview switch: `?state=loading` or `?state=error` shows those states. Replace with your request status. */
export function useScreenState(): "ready" | "loading" | "error" {
  const s = useRouter().params.get("state");
  return s === "loading" || s === "error" ? s : "ready";
}
