import Link from "next/link";
import { Logo } from "./ui/logo";

export const Header = () => {
  return (
    <header className="sticky top-4 left-4 right-4 w-full z-50 px-6 py-2 backdrop-blur-xs bg-stone-600/60 border-b-2 border-orange-600/90 shadow-lg shadow-orange-400/50">
      <div className="flex items-center justify-between">
        <Link href="/">
          <Logo />
        </Link>
      </div>
    </header>
  );
};
