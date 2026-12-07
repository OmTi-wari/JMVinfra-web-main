import { Reveal } from "@/components/Reveal";

export function WelcomeStrip() {
  return (
    <section
      id="welcome"
      className="scroll-mt-20 border-b border-neutral-200 bg-white py-14 lg:py-18"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]">
              ENGINEERING WITH PURPOSE
            </span>
            <h2 className="mt-3 font-sans text-3xl font-extrabold tracking-tight text-[#18181B] sm:text-4xl lg:text-5xl">
              Welcome to JMV Infra
            </h2>
            <div className="mx-auto mt-4 h-0.5 w-12 bg-[#E65100]" aria-hidden="true" />
            <p className="mt-5 text-base leading-relaxed text-neutral-600 sm:text-lg sm:leading-8">
              Built for the work ahead. JMV Infra brings together construction, infrastructure and
              engineering capabilities for projects that demand practical execution, uncompromising
              quality, and dependable site delivery.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
