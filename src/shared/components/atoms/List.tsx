import { Fragment } from "react";
import type { ListProps } from "@/shared/types/types";
import { cn } from "@/lib/utils";

function List<T>({
  items,
  renderItem,
  getKey,
  className,
  children,
  as = "ul",
  ...props
}: ListProps<T> & { as?: "ul" | "ol" }) {
  const Tag = as as "ul";

  return (
    <Tag className={cn("list-none", className)} {...props}>
      {items.map((item,index) => (
        <Fragment key={getKey(item)}>{renderItem(item,index)}
        {children}
        </Fragment>
      ))}
    </Tag>

  );
}

export { List };