import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type GridProps<T> = {
  items: T[];
  renderItem: (item: T) => ReactNode;
  getKey: (item: T) => string;
  className?: string;
};

function Grid<T>({
  items,
  renderItem,
  getKey,
  className,
}: GridProps<T>) {
  return (
    <div
      className={cn(
        "grid gap-(--space-xl) sm:grid-cols-2 lg:grid-cols-3",
        className
      )}
    >
      {items.map((item) => (
        <div key={getKey(item)}>
          {renderItem(item)}
        </div>
      ))}
    </div>
  );
}

export { Grid };