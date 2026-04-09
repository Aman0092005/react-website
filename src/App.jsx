import './components/hero-section/heroSection.css';
import './components/feature-section/feature.css';
import './components/offer-section/offer.css';
import './components/feedback-section/feedback.css';
import './components/footer-section/footer.css';

import Hero from './components/hero-section/Hero'; 
import Feature from './components/feature-section/Feature';
import Offer from './components/offer-section/Offer';
import Feedback from './components/feedback-section/Feedback';
import Footer from './components/footer-section/Footer';




function App()
{

  return (
  <>
    <Hero />
    <Feature />
    <Offer />
    <Feedback />
    <Footer />
  </>
  );
}



export default App;