
import Question from "./Question";






function Offer()
{

    return (
        <section className="offer-section section-size">
            <div className="offer-section-abs-img-1" id="mediumThread">
                <img src="./img/offer-img/vector-medium-thread.svg" alt="Vector thread image" />
            </div>
            <div className="offer-section-abs-img-2">
                    <img src="./img/vector5.svg" alt="Vector image" />
            </div>
            {/* <div className="offer-section-abs-img-3">
                <img src="./img/offer-img/circle-img.png" alt="Vector thread image" />
            </div> */}
            <h2>What we <span className="green">can</span> <br/> offer you!</h2>
            <div className="offer-section-question-container">
                <Question p={"Office of multiple interest content"} h={"Colaborative & partnership"} borderTop={true} borderBottom={false} />
                <Question p={"The hanger US Air force digital experimental"} h={"We talk about our weight"} borderTop={true} borderBottom={false} />
                <Question p={"Delta faucet content, social, digital"} h={"Piloting digital confidence"} borderTop={true} borderBottom={true} />
            </div>
        </section>
    );
}




export default Offer;