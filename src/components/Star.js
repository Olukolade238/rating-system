import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

function Star( { filled, onClick, onHover, onLeave } ) {
    return (
        <>
            <FontAwesomeIcon 
                icon={faStar}
                size= "2x"
                style={{
                    cursor: "pointer",
                    color: filled ? "gold" : "gray",
                }}    
                onClick={onClick}
                onMouseEnter={onHover}
                onMouseLeave={onLeave}
            />
        </>
    )
}

export default Star;