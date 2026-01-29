
import BrandHero from './components/BrandHero';
import SeriesGrid from './components/SeriesGrid';
import JoinMovement from './components/JoinMoment';

function App() {
  return (
    <main className="min-h-screen bg-[#F1F1F1]">
      {/* Section 1: Hero */}
      <BrandHero />
      
      {/* Section 2: Experiment/Series Grid */}
      <SeriesGrid />
      
      {/* Section 3: Movement/Contact */}
      <JoinMovement />
    </main>
  );
}

export default App;