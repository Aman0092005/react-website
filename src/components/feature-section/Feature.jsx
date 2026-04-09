import Feature1 from "./Feature1";
import Feature2 from "./Feature2";






function Feature()
{

    return (
        <section className="feature-section section-size">
            <div className='ellipse-blur-img'>
                <img src="./img/ellipse-blur.svg" alt="Ellipse blur image" />
            </div>
            <Feature1 />
            <Feature2 />
        </section>
    );
}



export default Feature;