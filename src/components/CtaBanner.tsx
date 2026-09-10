import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/Reveal";

export function CtaBanner() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <Reveal>
          <div className="rounded-[2rem] bg-[#E65100] px-8 py-12 text-white shadow-xl sm:px-14 sm:py-16">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-white/80">
                LET'S BUILD
              </p>
              <h2 className="mt-4 font-sans text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.85rem]">
                Need a dependable infrastructure partner?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                Share your project scope, timing and location to explore the right delivery model for your requirements.
              </p>
            </div>

            <div className="mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-wider text-[#E65100] transition-all duration-200 hover:bg-neutral-100 hover:shadow-lg"
              >
                <span>GET IN TOUCH</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
