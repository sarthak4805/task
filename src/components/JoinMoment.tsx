
// Replace with your actual image path
import personImg from '../assets/person-img.jpg';

const JoinMovement = () => {
  return (
    /* py-12 reduces the overall section height */
    <section className="w-full bg-[#052C27] py-12 px-6 md:px-12 lg:px-20 flex justify-center font-['Anton']">
      <div className="max-w-[1400px] w-full grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-20 items-center">
        
        {/* Left Side: Image with thin gold border */}
        <div className="relative">
          <div className="rounded-lg overflow-hidden border border-[#D4AF37]/40">
            <img 
              src={personImg} 
              alt="Movement Lead" 
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Right Side: Content & Form */}
        <div className="text-white flex flex-col justify-center">
          <div className="mb-6">
            <h4 className="text-[#F1F1F1] text-lg font-normal uppercase tracking-wider mb-2">
              Building for Bharat
            </h4>
            <h2 className="text-6xl md:text-8xl font-normal uppercase leading-[0.9] tracking-tight">
              Join the Movement
            </h2>
          </div>

          {/* Using font-sans for the paragraph to keep it readable, as Anton is very thick */}
          <p className="text-gray-300 text-[15px] font-sans font-medium leading-snug max-w-lg mb-10 uppercase">
            A movement to empower founders, creators, and dreamers from Tier 2 & 3 India. <br/>
            Building community, mindset, and digital tools to help them stay in the game.
          </p>

          <div className="space-y-5">
            <h3 className="text-2xl uppercase tracking-wide">Register Now</h3>
            
            <form className="space-y-4 max-w-xl" onSubmit={(e) => e.preventDefault()}>
              <div className="flex flex-col md:flex-row gap-4">
                <input 
                  type="text" 
                  placeholder="name" 
                  className="w-full px-5 py-3 rounded-md bg-[#F5F5F5] text-gray-800 placeholder-gray-500 focus:outline-none font-sans"
                />
                <input 
                  type="email" 
                  placeholder="email" 
                  className="w-full px-5 py-3 rounded-md bg-[#F5F5F5] text-gray-800 placeholder-gray-500 focus:outline-none font-sans"
                />
              </div>
              
              <button 
                type="submit"
                className="w-full py-3.5 rounded-md border border-[#D4AF37]/30 bg-[#121212] text-white font-normal uppercase tracking-[0.2em] hover:bg-black transition-all"
              >
                submit
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};

export default JoinMovement;