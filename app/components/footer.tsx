import { Logo } from "./ui/logo";
import { Instagram, Facebook, Mail, MapPin, Phone, XIcon } from "lucide-react";

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: XIcon, href: "#", label: "Twitter" },
];

export const Footer = () => {
  return (
    <footer className="p-4 rounded-md left-4 right-4 w-full z-50 px-6 py-2 backdrop-blur-xs bg-stone-600/60 border-t-4 border-stone-700">
      <div className="flex items-center justify-between">
        <Logo />
        {/* Social Links */}
        <div className="flex items-center gap-3 mt-2">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="w-9 h-9 rounded-lg bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label={social.label}
            >
              <social.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
