




function Question({p, h, borderTop, borderBottom})
{
    return (
        <div className={`offer-section-question ${borderTop && "offersection-question-b-t"} ${borderBottom && "offersection-question-b-b"} `}>
            <p>{p}</p>
            <h3>{h}</h3>
            <div className="offer-section-question-arrow">
                <img src="./img/offer-img/arrow4.svg" alt="Vector arrow image" />
            </div>
        </div>
    );
}



export default Question;