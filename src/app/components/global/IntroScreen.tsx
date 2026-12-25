import { introScript } from "../../lib/intro";
import InlineScript from "./InlineScript";

const TRIANGLE = "M158.2 143.9L371.4 255.4 158.9 373.2Z";

export default function IntroScreen() {
  return (
    <>
      <div
        id="intro"
        hidden
        aria-hidden="true"
        suppressHydrationWarning
        className="intro fixed inset-0 z-[100] flex w-screen items-center justify-center overflow-hidden text-[max(2.5rem,7vmin)] leading-none"
      >
        <svg
          viewBox="0 0 500 500"
          className="-ml-[0.4em] size-[3.5em] shrink-0 overflow-visible"
        >
          <defs>
            <linearGradient
              id="intro-left"
              gradientUnits="userSpaceOnUse"
              x1="44"
              y1="369"
              x2="167"
              y2="156"
            >
              <stop stopColor="#f68937" />
              <stop offset="1" stopColor="#fcb226" />
            </linearGradient>
            <linearGradient
              id="intro-top"
              gradientUnits="userSpaceOnUse"
              x1="229"
              y1="198"
              x2="329"
              y2="85"
            >
              <stop stopColor="#fcb239" />
              <stop offset="1" stopColor="#fdb61b" />
            </linearGradient>
            <linearGradient
              id="intro-bottom"
              gradientUnits="userSpaceOnUse"
              x1="216"
              y1="328"
              x2="348"
              y2="402"
            >
              <stop stopColor="#f68937" />
              <stop offset="1" stopColor="#fdb723" />
            </linearGradient>
            <linearGradient
              id="intro-light"
              gradientUnits="userSpaceOnUse"
              x1="212"
              y1="287"
              x2="302"
              y2="199"
            >
              <stop stopColor="#fcc03c" />
              <stop offset="1" stopColor="#fbe56e" />
            </linearGradient>
          </defs>

          <g className="intro-zoom">
            <path
              className="fill-[#171717]"
              fillRule="evenodd"
              d={`M-2e4-2e4h4e4v4e4h-4e4z${TRIANGLE}`}
            />
            <path
              className="intro-guides"
              d="M158.5-2e4V2e4M-19842-10316L20158 10604M-19841 11459L20159-10713"
            />
            <g className="intro-panels">
              <path
                className="intro-panel [--x:0px] [--y:200px]"
                fill="url(#intro-left)"
                d="M63.2 137A26 26 0 0 1 101.2 114L160 144.8V357A23 23 0 0 1 147.6 377.4L104.2 401A26.2 26.2 0 0 1 65.3 378Z"
              />
              <path
                className="intro-panel [--x:-177px] [--y:-93px] [animation-delay:180ms]"
                fill="url(#intro-top)"
                d="M157.4 35.7A19.6 19.6 0 0 1 186.1 18.3L375 117.5A76.7 76.7 0 0 1 371.4 255.4L169.7 151.6A23 23 0 0 1 158.1 130Z"
              />
              <path
                className="intro-panel [--x:175px] [--y:-97px] [animation-delay:260ms]"
                fill="url(#intro-bottom)"
                d="M158.9 371.5L367.9 257.1 392.7 269.7A61.3 61.3 0 0 1 394 377.6L375.2 387.6 320.4 358.7A12.7 12.7 0 0 0 301.8 370V425.8L187.5 485A20 20 0 0 1 158.3 467.2Z"
              />
            </g>
            <g className="intro-light">
              <path fill="url(#intro-light)" d={TRIANGLE} />
              <path
                fill="#fcb03f"
                d="M158.9 240L233.9 282.1A27 27 0 0 1 237.5 329.6L158.9 373.2Z"
              />
            </g>
            <path
              className="intro-play"
              fill="#fdba4a"
              d="M311.4 376.4A8 8 0 0 1 323.2 369.4L377.9 398.9A6.9 6.9 0 0 1 377.9 411.1L323.2 441A8 8 0 0 1 311.4 434Z"
            />
          </g>
        </svg>

        <div className="intro-name font-semibold tracking-[-0.045em] text-brand">
          IFTECH
          <span className="mt-[0.16em] block text-[0.44em] font-medium tracking-[0.15em] text-white">
            SOLUSINDO
          </span>
        </div>
      </div>
      <InlineScript html={introScript} />
    </>
  );
}
