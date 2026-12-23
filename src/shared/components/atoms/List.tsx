import type { ListProps } from "@/shared/types/types";
import { cn } from "@/lib/utils";
import { Fragment } from "react";

function List<T>({
  items,
  renderItem,
  getKey,
  className,
  as = "ul",
  ...props
}: ListProps<T> & { as?: "ul" | "ol" }) {
  const Tag = as as "ul";

  return (
    <Tag className={cn("list-none", className)} {...props}>
      {items.map((item) => (
        <Fragment key={getKey(item)}>{renderItem(item)}</Fragment>
      ))}
    </Tag>
  );
}

export { List };