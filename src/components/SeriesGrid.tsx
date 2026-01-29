
// Asset imports - replace these with your actual local paths
import series1 from '../assets/series1.png';
import series2 from '../assets/series-2.png';
import series3 from '../assets/series-3.png';
import series4 from '../assets/series-4.jpg';
const SeriesGrid = () => {
  const cards = [
    { id: 1, img: series1 },
    { id: 2, img: series2 },
    { id: 3, img: series3 },
    { id: 4, img: series4 },
  ];

  return (
    <section className="w-full bg-[#111111] py-20 px-6 md:px-12 lg:px-20 font-sans font-['Anton']">
      <div className="max-w-[1400px] mx-auto">
        {/* Section Header */}
        <h3 className="text-white text-xl md:text-2xl font-medium mb-12 max-w-2xl leading-snug">
          Every brand, every initiative, every experiment you <br />
          see here — was born from one shared belief:
        </h3>

        {/* Grid Container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div key={card.id} className="relative group cursor-pointer overflow-hidden rounded-sm">
              <img 
                src={card.img} 
                alt={`Series ${card.id}`} 
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Specialized "View Series" Button on first card */}
              {index === 0 && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="bg-[#F1F1F1] text-[#052C27] w-24 h-24 rounded-full flex flex-col items-center justify-center text-center p-2 shadow-xl border-2 border-[#D4AF37]">
                    <span className="text-sm font-bold leading-tight uppercase">View <br/> Series</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-end mt-12">
          <button className="flex items-center gap-3 text-white group">
            <span className="text-lg font-medium tracking-wide">Checkout</span>
            <div className="w-10 h-10 rounded-full bg-[#333333] flex items-center justify-center transition-colors group-hover:bg-[#444444]">
              <svg 
                width="18" height="18" viewBox="0 0 24 24" fill="none" 
                stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7"></line>
                <polyline points="7 7 17 7 17 17"></polyline>
              </svg>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default SeriesGrid;