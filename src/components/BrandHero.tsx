// Asset imports
import alkeshLogo from '../assets/aklesh-logo.png'; 
import bgImg from '../assets/bg-mask.jpg'; 

const BrandHero = () => {
  return (
    <div className="relative min-h-screen w-full bg-[#F1F1F1] text-[#052C27] font-sans pb-10 overflow-x-hidden">

      {/* ================= NAVBAR ================= */}
      <nav className="z-20 w-full px-4 pt-4 md:px-6 md:pt-6">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between rounded-full bg-[#052C27] py-3 pl-6 pr-4 text-white shadow-lg md:pl-12">
          <img src={alkeshLogo} alt="AL KESH" className="h-5 w-auto" />

          <div className="hidden space-x-10 text-[13px] font-medium md:flex">
            <a href="#" className="border-b border-white pb-0.5">Brand Soul</a>
            <a href="#" className="opacity-90 hover:opacity-100">Building For Bharat</a>
            <a href="#" className="opacity-90 hover:opacity-100">Learn with AG</a>
          </div>

          <button className="rounded-full bg-white px-6 py-2 text-[12px] font-bold text-[#052C27] hover:bg-gray-200 md:px-8 md:py-3 md:text-[13px]">
            Work With Me
          </button>
        </div>
      </nav>

      {/* ================= HERO TEXT ================= */}
      <main className="relative flex flex-col items-center justify-center px-4 py-16 md:py-20">
        <div className="flex flex-col items-center leading-[0.9]">

          {/* BRAND SOUL */}
          <h1
            className="
              select-none 
              text-center 
              uppercase 
              text-transparent
              text-[96px] 
              sm:text-[140px] 
              md:text-[324px]
              mb-6 md:mb-[48px]
            "
            style={{
              fontFamily: '"Anton", sans-serif',
              fontWeight: 400,
              lineHeight: '0.9',
              letterSpacing: '0em',
              backgroundImage: `url(${bgImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center 25%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              transform: 'scaleX(0.92)',
            }}
          >
            Brand Soul
          </h1>

          {/* ALCHEMIST */}
          <h1
            className="
              select-none 
              text-center 
              uppercase 
              text-transparent
              text-[96px] 
              sm:text-[140px] 
              md:text-[324px]
            "
            style={{
              fontFamily: '"Anton", sans-serif',
              fontWeight: 400,
              lineHeight: '0.9',
              letterSpacing: '0em',
              backgroundImage: `url(${bgImg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center 75%',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              transform: 'scaleX(0.92)',
            }}
          >
            Alchemist
          </h1>

        </div>
      </main>

      {/* ================= BOTTOM CONTENT ================= */}
      <div className="mx-auto mb-10 flex w-full max-w-[1400px] flex-col gap-6 px-4 pt-2 md:-mt-2 md:flex-row md:items-end md:justify-between md:px-10">

        <p className="max-w-md text-[13px] font-bold uppercase leading-[1.3] tracking-tight text-[#052C27] md:text-[14px]">
          Bringing out the soul within every brand where<br />
          meaning, emotion, and identity become one.
        </p>

        <button className="group flex items-center gap-4 self-start rounded-full bg-[#052C27] py-2 pl-8 pr-2 text-white transition-all hover:scale-[1.02] md:gap-6 md:pl-10">
          <span className="text-[14px] font-bold md:text-[16px]">Let Connect</span>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A3D39] md:h-12 md:w-12">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </div>
        </button>

      </div>
    </div>
  );
};

export default BrandHero;
