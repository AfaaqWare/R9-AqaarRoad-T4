
import { Fragment } from "react";
import type { ListProps } from "@/shared/types/types";
import { cn } from "@/lib/utils";

function List<T>({ items, renderItem, getKey, className, children, ...props }: ListProps<T>) {
  return (
    <ul className={cn("list-none", className)} {...props}>
      {items.map((item, index) => (
        <Fragment key={getKey(item)}>{renderItem(item, index)}</Fragment>
      ))}
      {children}
    </ul>
  );
}

export { List };