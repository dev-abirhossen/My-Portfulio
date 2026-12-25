const socials = [
  {
    label: "Instagram",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="17.4" cy="6.6" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="8" cy="8" r="1.2" fill="currentColor" />
        <path d="M7 10.5v6.5M11.5 17v-3.8c0-1.9 1.1-3.2 2.8-3.2 1.6 0 2.7 1.1 2.7 3.2V17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Dribbble",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M5.2 7.5c3.5 2.2 6.7 2.8 13.6 2.2M8.2 20c2.2-3.8 4.2-7.7 5.2-15M4.2 14.5c4.2-.6 8.7.2 12.7 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Behance",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 6h5.2c2.5 0 4.1.9 4.1 3 0 1.2-.6 2.1-1.7 2.5 1.5.4 2.3 1.4 2.3 3 0 2.4-1.8 3.5-4.5 3.5H3V6Zm3 4.8h2.1c1 0 1.5-.4 1.5-1.3 0-.8-.5-1.2-1.5-1.2H6v2.5Zm0 5h2.3c1.1 0 1.7-.5 1.7-1.5s-.6-1.5-1.7-1.5H6v3ZM15 8.2h5M15.5 15.3c0 1.6 1 2.8 2.7 2.8 1.2 0 2-.5 2.5-1.4M15.5 15.3h5.2c.1-2.2-1-3.7-2.7-3.7-1.6 0-2.7 1.3-2.7 3.2 0 .2 0 .3.1.5Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const stats = [
  { value: "5+", label: "Experiences" },
  { value: "20+", label: "Project done" },
  { value: "80+", label: "Happy Clients" },
];

const Banner = () => {
  return (
    <section id="home" className="bg-[#121212] px-5 pb-[80px] pt-[30px] sm:px-10 lg:px-20 lg:pb-[150px]">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-16 lg:min-h-[781px] lg:flex-row lg:justify-between lg:gap-10">
        <div className="flex w-full flex-col gap-[80px] lg:w-[590px] lg:pt-[64px]">
          <div className="flex flex-col gap-[61px]">
            <div className="flex flex-col gap-[17px]">
              <div className="flex flex-col gap-[24px]">
                <div className="flex flex-col gap-[10px]">
                  <p className="text-[24px] font-semibold leading-none tracking-[0.03em] text-[#707070]">
                    Hi I am
                  </p>
                  <p className="text-[28px] font-bold leading-none tracking-[0.03em] text-[#959595]">
                    Mahmood Fazile
                  </p>
                </div>
                <h1 className="bg-[linear-gradient(110deg,#984300_0%,#FD6F00_42%,#CA5900_90%)] bg-clip-text text-[42px] font-black leading-[1.2] tracking-[0.03em] text-transparent sm:text-[56px] lg:text-[70px]">
                  UI/UX designer
                </h1>
              </div>

              <div className="flex gap-[20px] pt-[16px]">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href="#contact"
                    aria-label={social.label}
                    className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#575757] bg-white/[0.04] text-[#959595] transition-colors hover:border-[#FD6F00] hover:text-[#FD6F00]"
                  >
                    <span className="h-[24px] w-[24px]">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-[24px]">
              <a
                href="#contact"
                className="rounded-[8px] bg-[linear-gradient(129deg,#FD6F00_3%,#E46400_95%)] px-10 py-[12px] text-[20px] font-bold leading-[1.6] tracking-[0.03em] text-white transition-opacity hover:opacity-90"
              >
                Hire Me
              </a>
              <a
                href="#contact"
                className="rounded-[8px] border-2 border-[#959595] px-10 py-[12px] text-[20px] font-bold leading-[1.6] tracking-[0.03em] text-[#959595] transition-colors hover:border-[#FD6F00] hover:text-[#FD6F00]"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="flex w-fit flex-col gap-[24px] rounded-[8px] bg-white/[0.04] p-[24px] sm:flex-row sm:gap-[30px]">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex flex-col gap-[12px] ${
                  index < stats.length - 1
                    ? "border-b border-[#959595] pb-[24px] sm:border-b-0 sm:border-r sm:pb-0 sm:pr-[30px]"
                    : ""
                }`}
              >
                <span className="text-[20px] font-bold leading-[1.6] tracking-[0.03em] text-[#FD6F00]">
                  {stat.value}
                </span>
                <span className="text-[20px] font-bold leading-[1.6] tracking-[0.03em] text-[#FEFEFE]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[618/781] w-full max-w-[618px] lg:h-[781px] lg:w-[618px]">
          <div className="absolute bottom-0 left-0 aspect-square w-full rounded-full bg-white/[0.04]" />
          <img
            src="/hero-person-730bf1.png"
            alt="Mahmood Fazile"
            className="absolute left-[7.93%] top-0 h-full w-[84.14%] object-cover object-center rounded-[120px] sm:rounded-[244px]"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;