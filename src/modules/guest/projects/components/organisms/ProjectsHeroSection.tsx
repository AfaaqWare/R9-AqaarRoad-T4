import Heading from "@/shared/components/atoms/heading";
import Paragraph from "@/shared/components/atoms/paragraph";
import React from "react";
import { projectsHeroImage } from "@/assets/images/images";

export default function ProjectsHeroSection() {
  return (
    <section
      className="bg-cover relative isolate flex flex-col justify-center items-center bg-center bg-no-repeat w-full h-[400px] "
      style={{ backgroundImage: `url(${projectsHeroImage.src}) ` }}
    >
      <div className="absolute inset-0 z-10 bg-black/85" />

      <div className=" m-md my-0 z-11 text-background flex project-hero flex-col justify-center w-[1050px] items-center gap-12 mx-auto bg-cover bg-center bg-no-repeat">
        <Heading className="font-bold text-title-40 leading-title-48 text-center p-10 ">
          المشاريع العقارية
        </Heading>
        <Paragraph className="font-semibold  leading-40 text-28 text-center">
          اكشتف احدث واهم المشاريع الاستثمارية الكبرى في مصر . نحن نجمع لك نخبة
          المطورين العقاريين في مكان واحد لتجد وجهتك القادمة
        </Paragraph>
      </div>
    </section>
  );
}
