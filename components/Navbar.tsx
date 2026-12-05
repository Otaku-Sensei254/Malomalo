"use client";

import StaggeredMenu, {
  type StaggeredMenuItem,
  type StaggeredSocialItem,
} from "./StaggeredMenu";

const DRAWER_ITEMS: StaggeredMenuItem[] = [
  { label: "Home", ariaLabel: "Go to home page", link: "/" },
  { label: "Menu", ariaLabel: "Explore our Swahili BBQ menu", link: "/menu" },
  { label: "About", ariaLabel: "Read our Kilimani story", link: "/about" },
  { label: "Events", ariaLabel: "Private dining, catering and live music", link: "/events" },
  { label: "Gallery", ariaLabel: "View food, garden and cats gallery", link: "/gallery" },
  { label: "Book Table", ariaLabel: "Reserve a table at Malo Malo BBQ", link: "/book" },
  { label: "Contact", ariaLabel: "Get in touch with us", link: "/contact" },
];

const DESKTOP_ITEMS: StaggeredMenuItem[] = [
  { label: "Home", ariaLabel: "Go to home page", link: "/" },
  { label: "About", ariaLabel: "Read our Kilimani story", link: "/about" },
  { label: "Menu", ariaLabel: "Explore our Swahili BBQ menu", link: "/menu" },
  { label: "Events", ariaLabel: "Private dining, catering and live music", link: "/events" },
  { label: "Gallery", ariaLabel: "View food, garden and cats gallery", link: "/gallery" },
  { label: "Contact", ariaLabel: "Get in touch with us", link: "/contact" },
];

const SOCIAL_ITEMS: StaggeredSocialItem[] = [
  { label: "WhatsApp", link: "https://wa.me/254723207207" },
  { label: "Instagram", link: "https://instagram.com" },
  { label: "Glovo", link: "https://glovoapp.com" },
];

export default function Navbar() {
  return (
    <StaggeredMenu
      position="right"
      items={DRAWER_ITEMS}
      desktopItems={DESKTOP_ITEMS}
      socialItems={SOCIAL_ITEMS}
      displaySocials
      displayItemNumbering
      isFixed
      menuButtonColor="#fdfaf5"
      openMenuButtonColor="#d4a373"
      changeMenuColorOnOpen
      colors={["#d4a373", "#7a4b26", "#2d5a3a"]}
      accentColor="#d4a373"
    />
  );
}
