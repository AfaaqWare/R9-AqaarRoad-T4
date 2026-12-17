export interface NavItem {
  id: number;
  key: "home" | "properties" | "projects" | "contact" | "about" | "booking";
  link: string;
}

const NavData: NavItem[] = [
  { id: 1, key: "home", link: "/" },
  { id: 2, key: "properties", link: "/properties" },
  { id: 3, key: "projects", link: "/projects" },
  { id: 4, key: "contact", link: "/contact" },
  { id: 5, key: "about", link: "/about" },
  { id: 6, key: "booking", link: "/booking" },
];

export default NavData;
