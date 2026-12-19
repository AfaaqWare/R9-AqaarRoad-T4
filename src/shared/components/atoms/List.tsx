import { ListProps } from "@/shared/types/types";


function List({ children, className, ...props }: ListProps) {
  return (
    <ul className={className} {...props}>
      {children}
    </ul>
  );
}

export { List };