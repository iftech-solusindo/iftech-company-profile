import Image from "next/image";

interface Technology {
  name: string;
  logo: string;
}

const technologies: Technology[] = [
  {
    name: "Laravel",
    logo: "/hero-slider/laravel-96.png",
  },
  {
    name: "Java",
    logo: "/hero-slider/java.svg",
  },
  {
    name: "Spring Boot",
    logo: "/hero-slider/spring-boot.svg",
  },
  {
    name: "Node.js",
    logo: "/hero-slider/nodejs.svg",
  },
  {
    name: "Flutter",
    logo: "/hero-slider/flutter.svg",
  },
  {
    name: "Docker",
    logo: "/hero-slider/docker.svg",
  },
  {
    name: "Next.js",
    logo: "/hero-slider/nextjs.svg",
  },
  {
    name: ".NET",
    logo: "/hero-slider/dotnet.svg",
  },
  {
    name: "Golang",
    logo: "/hero-slider/golang.svg",
  },
];

export default function TechSlider() {
  const sliderItems = [...technologies, ...technologies];

  return (
    <section className="w-full bg-surface">
      <div className="container-main">
        <div className="relative overflow-hidden py-7 max-sm:py-5">
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-surface to-transparent max-sm:w-8" />

          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-surface to-transparent max-sm:w-8" />

          <div>
            <div className="tech-slider flex w-max">
              {sliderItems.map((technology, index) => (
                <div
                  key={`${technology.name}-${index}`}
                  aria-hidden={index >= technologies.length}
                  className="flex h-16 min-w-[164px] shrink-0 items-center justify-center gap-3 rounded-xl border border-line bg-surface px-5 transition-colors duration-300 hover:border-brand max-sm:h-12 max-sm:min-w-[128px] max-sm:gap-2 max-sm:rounded-lg max-sm:px-3"
                >
                  <Image
                    src={technology.logo}
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain max-sm:h-5 max-sm:w-5 dark:rounded-md dark:bg-white dark:p-1 max-sm:dark:p-0.5"
                  />

                  <span className="whitespace-nowrap text-sm font-semibold text-ink max-sm:text-sm">
                    {technology.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
