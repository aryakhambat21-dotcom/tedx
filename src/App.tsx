import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ScrollProgress } from './components/ScrollProgress';
import { OpeningSequence } from './components/OpeningSequence';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutTheme } from './components/AboutTheme';
import { Countdown } from './components/Countdown';
import { Speakers } from './components/Speakers';
import { Performances } from './components/Performances';
import { Timeline } from './components/Timeline';
import { ReliveMoments } from './components/ReliveMoments';
import { Sponsors } from './components/Sponsors';
import { Footer } from './components/Footer';
import { TicketsNotice } from './components/TicketsNotice';

export function App() {
  const [ticketsDialogOpen, setTicketsDialogOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-[100svh] bg-[#080808] text-[#E8E1DC]">
        <OpeningSequence />
        <ScrollProgress />
        <Navbar onTicketClick={() => setTicketsDialogOpen(true)} />

        <main>
          <Hero />
          <AboutTheme />
          <Countdown />
          <Speakers />
          <Performances />
          <Timeline />
          <ReliveMoments />
          <Sponsors />
        </main>

        <Footer />

        <TicketsNotice
          open={ticketsDialogOpen}
          onClose={() => setTicketsDialogOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
