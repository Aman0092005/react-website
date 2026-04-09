
import Profile from './Profile';




function Imagegallery()
{
    return (
        <div className="image-gallery" >
            <Profile name={"one profile-img-s1"} link={"./img/profile-img/p1.png"} />
            <Profile name={"two profile-img-s2"} link={"./img/profile-img/p2.png"} />
            <Profile name={"three profile-img-s1"} link={"./img/profile-img/p3.png"} />
            <Profile name={"four profile-img-s1"} link={"./img/profile-img/p4.png"} />
            <Profile name={"five profile-img-s2"} link={"./img/profile-img/p5.png"} />
            <Profile name={"six profile-img-s2"} link={"./img/profile-img/p6.png"} />
            <Profile name={"seven profile-img-s1"} link={"./img/profile-img/p7.png"} />
            <Profile name={"eight profile-img-s2"} link={"./img/profile-img/p8.png"} />
        </div>
    );
}



export default Imagegallery;