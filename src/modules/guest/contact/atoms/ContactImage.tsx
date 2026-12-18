import Image from "next/image";
import contact from "@/assets/images/contact.png";

export default function ContactImage() {
  return (
    <div>
      <Image
        src={contact}
        alt="Contact"
        width={1440}
        height={543}
        className="w-full"
      />
    </div>
  );
}
