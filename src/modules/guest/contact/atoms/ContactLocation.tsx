import Image from "next/image";
import LocationPin from "@/assets/images/LocationPin.png";
import Map from "@/assets/images/Map.png";

export default function ContactLocation() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 items-center m-auto max-w-full md:max-w-5xl gap-12 justify-center my-8 md:my-24 py-4 px-12">
      <div className="flex flex-col gap-4 justify-center items-center">
        <Image src={LocationPin} alt="" width={30} height={20} />
        <p className="text-[24px] font-bold">التجمع الخامس، القاهرة الجديدة</p>
        <p className="text-[18px] font-semibold">جمهورية مصر العربية</p>
      </div>
      <Image src={Map} alt="" width={480} height={100} />
    </div>
  );
}
