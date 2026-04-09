
import Personprofile from "./Personprofile";




function Feedback()
{
    return (
        <section className="feedback-section section-size">
            <div className="feedback-section-container">
                <div className="feedback-section-container-img-1">
                    <Personprofile link={"./img/feedback-img/p1.png"} size={6} name={"img-1"} />
                    <Personprofile link={"./img/feedback-img/p2.png"} size={4} name={"img-2"} />
                    <Personprofile link={"./img/feedback-img/p4.png"} size={10} name={"img-3"} />
                    <Personprofile link={"./img/feedback-img/p3.png"} size={6} name={"img-4"} />
                </div>
                <div className="feedback-section-container-text">
                    <h3><span className="green">What</span> our customer says About Us <div><img src="./img/vector5.svg" alt="" /></div></h3>
                    <div className="para-group">
                        <span className="q-1">“</span>
                        <p>Elementum delivered the site with in the timeline as they requested. In the end, the client found a 50% increase in traffic with in days since its 
                        launch. They also has an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable</p>
                        <span className="q-2">”</span>
                    </div>
                </div>
                <div className="feedback-section-container-img-2">
                    <Personprofile link={"./img/feedback-img/p5.png"} size={6} name={"img-5"} />
                    <Personprofile link={"./img/feedback-img/p6.png"} size={4} name={"img-6"} />
                    <Personprofile link={"./img/feedback-img/p7.png"} size={6} name={"img-7"} />
                    <Personprofile link={"./img/feedback-img/p8.png"} size={10} name={"img-8"} />
                </div>
            </div>
        </section>
    );
}




export default Feedback;