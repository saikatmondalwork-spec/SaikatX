import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactFloatingButton } from './components/ContactFloatingButton';
import './index.css';

function App() {
  return (
    <div style={{ backgroundColor: 'transparent', color: 'var(--text-primary)', minHeight: '100vh', overflowX: 'hidden' }}>
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
      </main>
      
      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '2rem', textAlign: 'center', marginTop: '4rem' }}>
        <p style={{ color: 'var(--text-secondary)' }}>
          © {new Date().getFullYear()} Saikat Mondal. Built with React & Three.js.
        </p>
      </footer>

      <ContactFloatingButton />
    </div>
  );
}

export default App;
