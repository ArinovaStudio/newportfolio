import logo from "@/public/assets/arinova.png";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
export { logo };

export const SITE_NAME = "Arinova Studio";
interface Tabs {
  title: string;
  link: string;
  number: string;
}

export const tabs: Tabs[] = [
  { title: "Home", link: "/", number: "01" },
  { title: "About", link: "/about-us", number: "02" },
  { title: "Blogs", link: "/blogs", number: "03" },
  { title: "Portfolio", link: "/portfolio", number: "04" },
  { title: "Case Studies", link: "/case-studies", number: "05" },
  { title: "Gallery", link: "/#design-gallery", number: "06" },
  { title: "Contact", link: "/#contact-info", number: "07" },
];

export const socials = [
  {
    icon: FaInstagram,
    href: "https://instagram.com/arinova.studio",
    label: "Instagram",
  },
  {
    icon: FaXTwitter,
    href: "https://x.com/arinovaStudio",
    label: "Twitter",
  },
  {
    icon: FaLinkedinIn,
    href: "https://linkedin.com/company/arinova-studio",
    label: "LinkedIn",
  },
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/share/1BR3tmRpMs",
    label: "Facebook",
  },
];

export const legalLinks = [
  { title: "Privacy Policy", href: "/privacy-policy" },
  { title: "Legal Terms", href: "/legal-terms" },
  { title: "Cookie Policy", href: "/cookie-policy" },
];

export const navLinks = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about-us" },
  { title: "Portfolio", href: "/portfolio" },
  { title: "Blogs", href: "/blogs" },
  { title: "Case Studies", href: "/case-studies" },
];
