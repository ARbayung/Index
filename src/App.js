import react from 'react';
import Hero from './components/Hero.jsx';
import Aboutme from './components/Aboutme.jsx';
import Projects from './components/Projects.jsx';
import Footer from './components/Footer.jsx'
import Section1 from './components/Section1.jsx'

export default function App() {
    return (
        <div className='relative'>
            <Hero />
            
            <Projects />
            <Aboutme />
            {/* <Section1/> */}
            <Footer/>
        </div>
    )
}

