import { useState } from "react"

export const Carousal = () => {

    const images = ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_L1SQWDOmMTfDFLLQ4WT8vG5QjpdjTtMC2kJbOcGr1w&s=10"
        , "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU10L4bqGRxtfXfjS4OMf-Qkx7Falltt_KlakC5vW_yA&s=10", 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk9jv7E5kjjTpVWODiFqJhop5StBCaN29LF12PROF1HQ&s=10', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMjbtwbc1pTg3qRpsSPKld7MXUjhrATko091tQJ74BKw&s=10']

    let [index, setIndex] = useState(0)

    let prev = () => {
        if (index <= 0) {
            setIndex(images.length - 1)
        } else {
            setIndex(index - 1)
        }
    }

    let next = () => {
        if (index >= images.length - 1) {
            setIndex(0);

        } else {
            setIndex(index + 1)
        }
    };

    //style={{ width: "400px", height: "300px" }}

    return (
        <>
            <div className="container">
                <div className="images" style={{ transform: `translateX(-${index}00%)` }}>
                    <img src={images[0]} />
                    <img src={images[1]} />
                    <img src={images[2]} />
                    <img src={images[3]} />
                    <img src={images[4]} />
                </div>
            </div>

            <button onClick={prev}>Previous</button>
            <button onClick={next}>Next</button>



        </>
    )
}
