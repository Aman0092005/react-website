import Footerlink from "./Footerlink";




function Footer()
{

    return (
        <section className="footer-section">
            <div className="arrow-img-1" >
                <img src="./img/footer-img/arrow-type.svg" alt="Vector image" />
            </div>
            <div className="arrow-img-2">
                <img src="./img/footer-img/arrow-type.svg" alt="Vector image" />
            </div>
            <div className="half-img">
                <img src="./img/footer-img/half-d.svg" alt="Vector image" />
            </div>
            <div className="footer-section-subscribe-container" >
                <h3>Subscribe to <br/> our newsletter</h3>
                <p>To make your stay special and even more memorable</p>
                <button>Subscribe Now</button>
            </div>
            <div className="footer-section-link-container">
                <div>
                    <h4>Company</h4>
                    <div className="g-4">
                        <Footerlink name={"Home"} />
                        <Footerlink name={"Studio"} />
                        <Footerlink name={"Service"} />
                        <Footerlink name={"Blog"} />
                    </div>
                </div>
                <div>
                    <h4>Terms & Policies</h4>
                    <div className="g-4">
                        <Footerlink name={"Privacy Policy"} />
                        <Footerlink name={"Terms & Conditions"} />
                        <Footerlink name={"Explore"} />
                        <Footerlink name={"Accesibility"} />
                    </div>
                </div>
                <div>
                    <h4>Follow Us</h4>
                    <div className="g-4">
                        <Footerlink name={"Instagram"} />
                        <Footerlink name={"Linkedln"} />
                        <Footerlink name={"Youtube"} />
                        <Footerlink name={"Twitter"} />
                    </div>
                </div>
                <div>
                    <h4>Terms & Policies</h4>
                    <div className="g-4">
                        <Footerlink name={"1498w Fluton ste, STE 2D Chicago, IL 63867."} />
                        <Footerlink name={"(123) 456789000"} />
                        <Footerlink name={"info@elementum.com"} />
                    </div>
                </div>
            </div>
            <div className="footer-complete">
                <Footerlink name={"©2026 Elementum. All rights reserved"} />
            </div>
        </section>
    );
}





export default Footer;