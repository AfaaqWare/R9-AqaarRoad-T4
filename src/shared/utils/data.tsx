import { NavigationIcon, TrendingUpIcon } from "@/assets/icons/icons";
import { UserProfileSummary } from "../types/types";
import {
  AreaIcon,
  BathIcon,
  BedIcon,
} from "@/assets/icons/icons";

export const FEATURES = [
  { key: "location", icon: NavigationIcon },
  { key: "prices", icon: TrendingUpIcon },
] as const;

export const ABOUT_HERO_STATS = [
  { key: "activeUsers", value: "+100,000" },
  { key: "listedProperties", value: "+50,000" },
  { key: "realEstateAgents", value: "+500" },
  { key: "yearsExperience", value: "5" },
] as const;

// NavData

import { NavItem } from "../types/types";

const NavData: NavItem[] = [
  { id: 1, title: "home", link: "/" },
  { id: 2, title: "properties", link: "/properties" },
  { id: 3, title: "projects", link: "/projects" },
  { id: 4, title: "contact", link: "/contact" },
  { id: 5, title: "about", link: "/about" },
  { id: 6, title: "booking", link: "/booking" },
];

export default NavData;
export const CURRENT_USER_PROFILE: UserProfileSummary = {
  name: "محمد عبدالله العمري",
  initial: "م",
  verifiedLabel: "حساب موثق",
  avatarUrl: "/images/mock/user-avatar.jpg",
};

export const INITIAL_UNREAD_COUNTS = {
  messages: 4,
  notifications: 3,
} as const;


const projectOption1 = [
  { label: "allCities", value: "all" },
  { label: "apple", value: "apple" },
  { label: "banana", value: "banana" },
  { label: "blueberry", value: "blueberry" },
];

const projectOption2 = [
  { label: "all", value: "all" },
  { label: "apple", value: "apple" },
  { label: "banana", value: "banana" },
  { label: "blueberry", value: "blueberry" },
];

const projectOption3 = [
  { label: "allDevelopers", value: "all" },
  { label: "apple", value: "apple" },
  { label: "banana", value: "banana" },
  { label: "blueberry", value: "blueberry" },
];

const projectOption4 = [
  { label: "anyPrice", value: "all" },
  { label: "apple", value: "apple" },
  { label: "banana", value: "banana" },
  { label: "blueberry", value: "blueberry" },
];

export {
  projectOption1,
  projectOption2,
  projectOption3,
  projectOption4,
};



// properties
export const PROPERTY_SPECS = [
  {
    id: "bathrooms",
    icon: BathIcon,
    valueKey: "count",
  },
  {
    id: "bedrooms",
    icon: BedIcon,
    valueKey: "count",
  },
  {
    id: "area",
    icon: AreaIcon,
    valueKey: "value",
  },
] as const;
