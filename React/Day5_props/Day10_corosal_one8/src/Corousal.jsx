
import { useEffect, useState } from "react";

export const Corousal = () => {

    const images = [
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_L1SQWDOmMTfDFLLQ4WT8vG5QjpdjTtMC2kJbOcGr1w&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQU10L4bqGRxtfXfjS4OMf-Qkx7Falltt_KlakC5vW_yA&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk9jv7E5kjjTpVWODiFqJhop5StBCaN29LF12PROF1HQ&s=10",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMjbtwbc1pTg3qRpsSPKld7MXUjhrATko091tQJ74BKw&s=10"
    ];

    const [index, setIndex] = useState(0); 

    useEffect(() => {
    const interval = setInterval(() => {
        setIndex((prevIndex) =>
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        );
    }, 3000);

    return () => clearInterval(interval);
}, [images.length]);

    const prev = () => {
        setIndex((prevIndex) =>
            prevIndex === 0 ? images.length - 1 : prevIndex - 1
        );
    };

    const next = () => {
        setIndex((prevIndex) =>
            prevIndex === images.length - 1 ? 0 : prevIndex + 1
        );
    };

    return (
        <div className="carousel">

            <div className="container">

                <div
                    className="images"
                    style={{
                        transform: `translateX(-${index * 100}%)`
                    }}
                >
                    {images.map((img, i) => (
                        <img src={img} key={i} alt={`Slide ${i + 1}`} />
                    ))}
                </div>

                <button className="prev" onClick={prev}>
                    &#10094;
                </button>

                <button className="next" onClick={next}>
                    &#10095;
                </button>

                <div className="dots">
                    {images.map((_, i) => (
                        <span
                            key={i}
                            className={index === i ? "dot active" : "dot"}
                            onClick={() => setIndex(i)}
                        ></span>
                    ))}
                </div>

            </div>

        </div>
    );
};
