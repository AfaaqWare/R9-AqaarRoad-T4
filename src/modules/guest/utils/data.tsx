import { CategoryTab } from "../types/types";
import type { TermItem } from "@/modules/guest/types/types";
import noorImage from "@/assets/images/our-team/member1.png";
import mostafaImage from "@/assets/images/our-team/member2.png";
import saraImage from "@/assets/images/our-team/member3.png";
import kareemImage from "@/assets/images/our-team/member4.png";
import ahmedImage from "@/assets/images/our-team/member5.png";

export const CATEGORY_TABS: readonly CategoryTab[] = [
  { id: "buy", label: "شراء" },
  { id: "rent", label: "إيجار" },
  { id: "commercial", label: "تجاري وإداري" },
  { id: "projects", label: "مشروعات جديدة" },
] as const;

export const PROPERTY_TYPES: string[] = [
  "شقة سكنية",
  "فيلا مستقلة",
  "توين هاوس / تاون هاوس",
  "دوبلكس / بنتهاوس",
  "مكتب إداري",
  "محل تجاري",
];

export const BUDGET_RANGES: string[] = [
  "أقل من ٢ مليون ج.م",
  "٢ - ٥ مليون ج.م",
  "٥ - ١٠ مليون ج.م",
  "١٠ - ٢٠ مليون ج.م",
  "أكثر من ٢٠ مليون ج.م",
];

export const ContactData: string[] = [
  "اقتراح",
  "إعلان",
  "مشكلة تقنية",
  "استفسار عام",
  "شراكة",
  "شكوى",
];
// 

// Contact Page
import { ContactInfoType } from "../types/types";
import { BiSolidPhoneCall } from "react-icons/bi";
import { PiMapPinAreaFill } from "react-icons/pi";
import { FaWhatsapp } from "react-icons/fa";
import { CiMail } from "react-icons/ci";

export const ContactInfo: ContactInfoType[] = [
  {
    id: "1",
    title: "اتصل بنا",
    subTitle: "19XXX",
    info: "السبت - الخميس : 9 ص: 6 م",
    icon: <BiSolidPhoneCall />,
  },
  {
    id: "2",
    title: "العنوان",
    subTitle: "القاهرة الجديدة، مصر",
    info: "التجمع الخامس، القاهرة",
    icon: <PiMapPinAreaFill />,
  },
  {
    id: "3",
    title: "واتساب",
    subTitle: "01xxxxxxxxx",
    info: "متاح 24/7",
    icon: <FaWhatsapp />,
  },
  {
    id: "4",
    title: "البريد الإلكتروني",
    subTitle: "info@aqarroad.com",
    info: "نرد خلال 24 ساعة",
    icon: <CiMail />,
  },
];
// Terms and Conditions page data
export const TERMS_LIST: readonly TermItem[] = [
  { key: "acceptance", number: "01" },
  { key: "serviceNature", number: "02" },
  { key: "userAccount", number: "03" },
  { key: "intellectualProperty", number: "04" },
  { key: "acceptableUse", number: "05" },
  { key: "disclaimer", number: "06" },
  { key: "governingLaw", number: "07" },
  { key: "updates", number: "08" },
];

export const teamMembers = [
    {
        id: 5,
        key: "ahmed",
        image: ahmedImage,
    },
    {
        id: 1,
        key: "noor",
        image: noorImage,
    },
    {
        id: 3,
        key: "kareem",
        image: kareemImage,
    },
    {
        id: 2,
        key: "mostafa",
        image: mostafaImage,
    },
    {
        id: 4,
        key: "sara",
        image: saraImage,
    },
]
