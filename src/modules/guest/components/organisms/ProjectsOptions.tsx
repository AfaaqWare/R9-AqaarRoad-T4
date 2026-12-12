import { Button } from "@/shared/components/ui/button";
import { Field, FieldLabel } from "@/shared/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";

import {
  projectOption1,
  projectOption2,
  projectOption3,
  projectOption4,
} from "@/shared/utils/data";

export default function ProjectsOptions() {
  return (
    <div className="flex w-[80%] m-auto mt-4 gap-4 items-end">
      <Field className="flex-1 min-w-0">
        <FieldLabel className="text-secondary font-semibold text-base leading-12">
          المدينة / المنطقة
        </FieldLabel>
        <Select items={projectOption1}>
          <SelectTrigger className="w-full border-1 text-base text-primary-dark-hover border-primary rounded-[8px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {projectOption1.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Field className="flex-1 min-w-0">
        <FieldLabel className="text-secondary font-semibold text-base leading-12">
          حالة المشروع
        </FieldLabel>
        <Select items={projectOption2}>
          <SelectTrigger className="w-full border-1 text-base text-primary-dark-hover border-primary rounded-[8px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {projectOption2.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Field className="flex-1 min-w-0">
        <FieldLabel className="text-secondary font-semibold text-base leading-12">
          المطور العقاري
        </FieldLabel>
        <Select items={projectOption3}>
          <SelectTrigger className="w-full border-1 text-base text-primary-dark-hover border-primary rounded-[8px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {projectOption3.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Field className="flex-1 min-w-0">
        <FieldLabel className="text-secondary font-semibold text-base leading-12">
          نطاق السعر
        </FieldLabel>
        <Select items={projectOption4}>
          <SelectTrigger className="w-full border-1 p-sm text-base text-primary-dark-hover border-primary rounded-[8px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {projectOption4.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      <Button className="bg-primary text-background font-semibold text-base rounded-md py-sm px-5xl leading-title-48 shrink-0">
        بحث
      </Button>
    </div>
  );
}