import Link from "next/link";
import { Ham, HamburgerIcon } from "lucide-react";

export const Logo = () => {
  return (
    <div>
      <Link href="/" className="flex items-center gap-1 transition-transform">
        <HamburgerIcon size={30} className="text-orange-500/80" />
        <span className="font-bold text-lg md:text-xl bg-clip-text text-transparent bg-linear-120 from-slate-100 via-orange-300 to-red-500">
          Burger App
        </span>
      </Link>
    </div>
  );
};
