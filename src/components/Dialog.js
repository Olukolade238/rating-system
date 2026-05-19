import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";

function Dialog( {onClose} ) {
    return (
        <div className="dialog-overlay" onClick={onClose}>
            <div className="dialog-box" onClick={(e) => e.stopPropagation()}>
                <FontAwesomeIcon icon={faCircleCheck} />
                <h2 className="dialog-title">Thank you for rating!</h2>
                <p className="rating-text">We appreciate your feedback.</p>

                <div className="dialog-buttons">
                    <button className="cancel-button" onClick={onClose}> Close </button>
                </div>
            </div>
        </div>
    );
}

export default Dialog;