
"use client";

import { Card } from "@/shared/components/ui/card";
import {
  CardFooter,
  CardHeader,
} from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import Image from "next/image";
import Heading from "@/shared/components/atoms/heading";
import { MapPinIcon } from "@/assets/icons/icons";
import { Text } from "@/shared/components/atoms/Text";
import useGetProperties from "@/modules/guest/public-properties/browse/hooks/UseGetProperties";
import { avp1 } from "@/assets/images/images";

export default function AvailabeProjects() {
  const { data, isLoading, isError } = useGetProperties();
  console.log("Properties count:", data?.items?.length);
console.log(
  "Property types:",
  data?.items?.map((item) => item.propertyType)
);

  console.log(data?.items);

  if (isLoading) {
    return <p>جاري تحميل العقارات...</p>;
  }

  if (isError) {
    return <p>حدث خطأ أثناء تحميل العقارات</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 my-5 w-[80%] mx-auto">
      {data?.items?.map((project) => (
        <Card
          key={project.id}
          className="relative w-full max-w-[390px] h-[490px] pb-0 mx-auto"
        >
          <Image
            src={project.primaryImage || avp1}
            alt={project.title}
            width={390}
            height={224}
            className="mt-0 object-cover w-full h-[224px]"
          />

          <CardHeader className="flex flex-col justify-center gap-2 mt-2">
            <Heading className="text-base font-semibold text-blue-dark-hover">
              {project.price} {project.currency}
            </Heading>

            <Heading className="text-md font-semibold text-ui-text-description">
              {project.title}
            </Heading>

            <div className="flex gap-2 items-center justify-center text-ui-text-description text-center">
              <MapPinIcon />
              <Text>
                {project.city}, {project.state}
              </Text>
            </div>

            <div className="flex gap-8 w-full border-t p-2 mx-auto mt-2 items-center justify-center text-ui-text-description">
              <Text>{project.bedroomsCount ?? 0} غرف</Text>
              <Text>{project.bathroomsCount ?? 0} حمام</Text>
              <Text>
                {project.areaSize} {project.areaUnit}
              </Text>
            </div>
          </CardHeader>

          <CardFooter className="absolute bottom-0 left-0 right-0 pb-2">
            <Button className="w-full font-bold text-md leading-6 py-lg text-blue-light-hover hover:bg-blue-dark-hover bg-secondary">
              عرض التفاصيل
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
