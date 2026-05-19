import { useState } from "react";
import Star from "./Star";

function StarRating() {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    const labels = ["", "Terrible", "Poor", "Okay", "Good", "Excellent"];

    return (
        <section className="star-rating" >
            <p className="rating-title">How would you rate us?</p>
            <div className="rating-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        filled={star <= (hover || rating)}
                        onClick={() => setRating(star)}
                        onHover={() => setHover(star)}
                        onLeave={() => setHover(0)}
                    />
                ))}
                <p className="rating-label">{labels[hover || rating]}</p>
            </div>
        </section>
    )
};

export default StarRating;