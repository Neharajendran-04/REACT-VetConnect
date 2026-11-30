import Hero from '../../Components/Hero';
import About from '../../Components/About'
import Services from '../../Components/Services'
import Doctors from '../../Components/Doctors';
import Contact from '../../Components/Contact';
import Header from '../../Components/Header';
import Footer from '../../Components/Footer';

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Services />
      <Doctors />
      <Contact />
      <Footer/>
    </>
  )
}

export default Home
