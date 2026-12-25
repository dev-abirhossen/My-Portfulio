import { useState } from "react";

const links = [
  { label: "Home", href: "#home", active: true },
  { label: "Services", href: "#services" },
  { label: "About me", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact me", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative z-50 bg-[#121212] px-5 pt-6 sm:px-10 lg:px-20 lg:pt-[47px]">
      <nav className="mx-auto flex h-14 max-w-[1280px] items-center justify-between lg:h-14">
        <a
          href="#home"
          className="bg-gradient-to-r from-[#FA6E00] to-[#E60026] bg-clip-text text-[30px] font-bold leading-none tracking-[0.03em] text-transparent [font-family:K2D,sans-serif]"
        >
          LOGO
        </a>

        <div className="hidden items-center gap-[60px] md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-[20px] font-medium tracking-[0.03em] transition-colors ${
                link.active
                  ? "text-[#FD6F00]"
                  : "text-[#959595] hover:text-[#FEFEFE]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-[8px] bg-[linear-gradient(129deg,#FD6F00_3%,#E46400_95%)] px-10 py-[12px] text-[16px] font-bold tracking-[0.03em] text-white transition-opacity hover:opacity-90 md:block"
        >
          Hire Me
        </a>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          className="flex h-10 w-10 items-center justify-center rounded-[8px] border border-[#959595]/40 text-white md:hidden"
        >
          <span className="relative block h-5 w-5">
            <span
              className={`absolute left-0 top-[3px] h-[2px] w-5 bg-current transition-transform ${
                isOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[9px] h-[2px] w-5 bg-current transition-opacity ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[15px] h-[2px] w-5 bg-current transition-transform ${
                isOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {isOpen && (
        <div className="mx-auto mt-4 flex max-w-[1280px] flex-col gap-4 rounded-[8px] border border-white/10 bg-[#1A1A1A] p-5 md:hidden">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`text-[18px] font-medium ${
                link.active ? "text-[#FD6F00]" : "text-[#959595]"
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 rounded-[8px] bg-[linear-gradient(129deg,#FD6F00_3%,#E46400_95%)] px-6 py-3 text-center text-[16px] font-bold text-white"
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;