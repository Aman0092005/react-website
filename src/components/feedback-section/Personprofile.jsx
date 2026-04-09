






function Personprofile({link, size, name})
{
    return (
        <div style={{height:`${size}rem`}} className={name} >
            <img src={link} alt="Person Image" style={{height:"100%", borderRadius:"50%"}} />
        </div>
    );
}



export default Personprofile