import { ContactInfo } from "../../utils/data";

export default function ContactUs() {
  return (
    <>
      <div className="flex w-full items-center justify-center bg-[#1C2638] my-4 py-12 md:py-24 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 justify-center justify-items-center m-auto  w-full md:max-w-4xl lg:max-w-7xl gap-8">
          {ContactInfo.map((item) => (
            <div
              key={item.id}
              className="flex justify-between w-[284] items-center py-2 px-4 rounded-xl border bg-[#F5F2E8]"
            >
              <div>
                <h1 className="font-bold">{item.title}</h1>
                <p className="ds-text-gold">{item.subTitle}</p>
                <p className="text-[#5E5D5D]">{item.info}</p>
              </div>

              <div className=" text-[#6F643D] text-[36px]">{item.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
