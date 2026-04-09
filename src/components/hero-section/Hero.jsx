import Nav from './Nav';
import Heroheading from './Heroheading';
import Herosubheading from './Herosubheading';
import Imagegallery from './Imagegallery';




function Hero()
{

    return (
        <section className="hero-section section-size">
        <div className='thread-img'>
            <img src="./img/vector-red.svg" alt="vector image" />
            <img src="./img/vector-black.svg" alt="" />
        </div>
        <Nav />
        <Heroheading />
        <Herosubheading />
        <Imagegallery />
  </section>
    );
}


export default Hero;