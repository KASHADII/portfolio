import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Home } from './pages/Home';
import { CustomCursor } from './components/ui/CustomCursor';
import { CommandPalette } from './components/ui/CommandPalette';
import { AnimatePresence } from 'framer-motion';

function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30">
        <CustomCursor />
        <CommandPalette />
        <Navbar />
        
        {/* AnimatePresence allows components to animate out when they're removed from the React tree */}
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
