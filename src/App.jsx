import React from 'react';
import Hero from './components/Hero';
import SkillCards from './components/SkillCards';
import LinkList from './components/LinkList';
import FloatingContact from './components/FloatingContact';
import Footer from './components/Footer';

function App() {
    return (
        <div className="relative min-h-screen bg-jet-black text-pure-white selection:bg-charcoal selection:text-pure-white font-sans overflow-x-hidden">

            {/* Background radial gradient for subtle depth */}
            <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_center,rgba(51,51,51,0.2)_0%,transparent_100%)]"></div>

            <main className="relative z-10 w-full h-full flex flex-col items-center">
                <Hero />
                <SkillCards />
                <LinkList />
            </main>

            {/* Global Components */}
            <FloatingContact />
            <Footer />
        </div>
    )
}

export default App;
