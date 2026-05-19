import { FaStar } from 'react-icons/fa';
import { useState } from 'react';

function Dialog( {onClose} ) {
    const [rating, setRating] = useState(0);
    const [hover, setHover] = useState(0);

    const LABELS = {
        0: '',
        1: 'Terrible',
        2: 'Poor',
        3: 'Okay',
        4: 'Very good',
        5: 'Excellent',
    };

    return (
        <div style={overlayStyle} onClick={onClose} >
            <div style={boxStyle} onClick={(e) => e.stopPropagation()}>
                <h2>Rate your experience</h2>
                {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                        key={star}
                        filled={star <= (hover || rating)}
                        onClick={() => setRating(star)}
                        onHover={() => setHover(star)} 
                        onLeave={() => setHover(0)}
                    />
                ))}

                <p>{labels[hover || rating]}</p>

                <button onClick={() => alert("Submitted!")}> Submit </button>
                <button onClick={onClose}> Cancel </button>
            </div>
        </div>
    );
}

export default Dialog;