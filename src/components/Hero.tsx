import HeroCanvas from './HeroCanvas';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full z-10 min-h-[500px] md:min-h-[460px] bg-gradient-to-r from-[#E6EAEF] via-[#F1F4F7] to-[#FFFFFF]"
    >
      {/* Hero to About soft background dissolve overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-b from-transparent to-white pointer-events-none z-[1]" />

      {/* Canvas: Running Verified SpringConstellationEngine with Top Canopy */}
      <HeroCanvas />

      {/* Subtle veil over nodes to keep focus on the hero text */}
      <div className="absolute inset-0 bg-white/35 pointer-events-none z-[2]" aria-hidden="true" />

      {/* Content sits above the animated node canvas. */}
      <div className="relative z-10 max-w-6xl mx-auto w-full h-full min-h-[500px] md:min-h-[460px] px-4 sm:px-6 lg:px-8 flex flex-col justify-center pt-8 sm:pt-12 md:pt-16 pb-4 sm:pb-6 pointer-events-none">
        <div className="w-full flex flex-col md:flex-row md:items-center md:justify-between gap-8 md:gap-10">
          <p className="w-full md:w-5/12 text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-[#0B192C] text-left pointer-events-auto">
            Delivering solutions through{' '}
            <span className="text-[#1E3A8A]">
              reliable software, AI systems, data pipelines, and resilient infrastructure.
            </span>
          </p>

          <div className="w-full md:w-7/12 text-left md:text-right py-4 sm:py-8 pointer-events-auto">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B192C]">
              Abdullah Mohammad Aref
            </h1>
            <p className="text-xs sm:text-sm font-bold tracking-widest text-[#1E3A8A] uppercase mt-3">
              SOFTWARE & MACHINE LEARNING ENGINEER
            </p>
            <p className="text-xs sm:text-sm text-slate-600 font-medium mt-2 tracking-wide">
              Data Science · Intelligent Applications · Cloud & DevOps
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
