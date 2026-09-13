import { Reveal } from "@/components/Reveal";

export function WelcomeStrip() {
  return (
    <section className="border-b border-[#E5E7EB] bg-[#FAFAFA] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          {/* Centered Editorial Header */}
          <div className="mx-auto max-w-4xl text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#E65100]">
              WELCOME TO JAI MAA VINDHYAVASINI ENGINEERING INFRA
            </p>
            <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-[-0.03em] text-[#18181B] sm:text-4xl lg:text-[44px] lg:leading-[1.15]">
              Engineering India's Infrastructure Landscape
            </h2>
            {/* Subtle Divider: 40px Horizontal Line in JMV Orange */}
            <div className="mx-auto mt-4 h-1 w-12 bg-[#E65100]" aria-hidden="true" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
