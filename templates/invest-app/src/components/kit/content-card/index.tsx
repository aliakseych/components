import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export type ContentCardProps = Omit<ComponentPropsWithoutRef<"div">, "title"> & {
  /** Card heading. */
  title?: string;
  /** One muted line under the title. */
  description?: string;
  /** Adds the hover lift and pointer cursor. Pair with a link inside. */
  interactive?: boolean;
};

export function ContentCard({ title, description, interactive = false, className, children, ...props }: ContentCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border bg-card p-6 text-card-foreground shadow-sm",
        interactive && "cursor-pointer transition-shadow duration-base ease-out hover:shadow-md motion-reduce:transition-none",
        className,
      )}
      {...props}
    >
      {title ? (
        <div className="mb-4">
          <h3 className="text-base font-semibold">{title}</h3>
          {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}
