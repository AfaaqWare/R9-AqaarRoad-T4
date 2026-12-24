import { Ellipsis } from "lucide-react";

export function OtpIcon() {
  return (
    <div className="mx-auto grid size-28 place-items-center rounded-full bg-(--color-secondary)/15">
      <div className="grid size-14 place-items-center ds-bg-secondary text-white [clip-path:polygon(50%_0,100%_38%,82%_100%,18%_100%,0_38%)]">
        <Ellipsis className="size-9" strokeWidth={4} />
      </div>
    </div>
  );
}