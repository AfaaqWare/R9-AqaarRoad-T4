import React from "react";
import { Badge } from "@/shared/components/ui/badge";
import { Card } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import {
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shared/components/ui/card";
import Image from "next/image";
import { heroImage, avp1, avp2, avp3 } from "@/assets/images/images";
import Heading from "./../../../../../shared/components/atoms/heading";
import { availableProjects } from "@/modules/guest/utils/data";
import Paragraph from "./../../../../../shared/components/atoms/paragraph";
import { MapPin } from "lucide-react";
export default function AvailabeProjects() {
  return (
    <div className="flex items-center gap-4 my-5 w-[80%] mx-auto justify-center ">
      {availableProjects.map((project) => (
        <Card
          key={project.id}
          className=" mx-auto relative w-[390px] h-[490px]   pb-0"
        >
          <Image
            src={project.image}
            alt="Event cover"
            className="mt-0 object-cover  w-[390px] h-[224px]"
          />
          <CardHeader className="flex flex-col  justify-center gap-2 mt-2">
            <Heading className="text-base font-semibold text-blue-dark-hover">
              {" "}
              {project.price} {project.currency}
            </Heading>
            <Heading className="text-lg font-semibold text-ui-text-description">
              {" "}
              {project.title}
            </Heading>
            <div className="flex gap-2 items-center justify-center text-ui-text-description text-center">
                <MapPin className=" w-md h-md" />

            <Paragraph className=" text-ui-text-description">
              {" "}
              {project.location}
            </Paragraph>
            </div>
            <div className="flex gap-8   w-full border-t p-2 mx-auto mt-2 items-center justify-center text-ui-text-description">
              <Paragraph className=""> {project.bedrooms} غرف</Paragraph>
              <Paragraph className=""> {project.bathrooms} حمام</Paragraph>
              <Paragraph className="">
                {" "}
                {project.area} {project.areaUnit}
              </Paragraph>
            </div>
          </CardHeader>
          <CardFooter className="pb-2 bottom-0 left-0 right-0 fixed absolute">
            <Button className=" w-full font-bold  text-lg leading-6 py-lg text-blue-light-hover hover:bg-blue-dark-hover bg-secondary">
              عرض التفاصيل
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
