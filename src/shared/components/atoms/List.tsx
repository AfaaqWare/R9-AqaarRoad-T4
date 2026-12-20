import type { ListProps } from "@/shared/types/types";
import { cn } from "@/lib/utils";
import { Fragment } from "react/jsx-runtime";

function List<T>({
  items,
  renderItem,
  getKey,
  className,
  ...props
}: ListProps<T>) {
  return (
    <ul className={cn("list-none", className)} {...props}>
      {items.map((item) => (
        <Fragment key={getKey(item)}>
          {renderItem(item)}
        </Fragment>
      ))}
    </ul>
  );
}

export { List };