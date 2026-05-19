import { FaStar } from "react-icons/fa";

function Star( { filled, onClick, onHover, onLeave } ) {
    return (
        <section>
            <FaStar 
                size={30}
                style={{
                    cursor: "pointer",
                    color: filled ? "gold" : "gray",
                }}    
                onClick={onClick}
                onMouseEnter={onHover}
                onMouseLeave={onLeave}
            />
        </section>
    )
}

export default Star;