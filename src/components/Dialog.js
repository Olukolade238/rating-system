function Dialog( {onClose} ) {
    return (
        <div className="dialog-overlay" onClick={onClose}>
            <div className="dialog-box" onClick={(e) => e.stopPropagation()}>
                <h2 className="dialog-title">Thank you for rating!</h2>
                <p className="rating-text">We appreciate your feedback.</p>

                <div className="dialog-buttons">
                    <button className="cancel-btn" onClick={onClose}> Close </button>
                </div>
            </div>
        </div>
    );
}

export default Dialog;