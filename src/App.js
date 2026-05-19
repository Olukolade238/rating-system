import { useState } from "react";
import StarRating from "./components/StarRating";
import Dialog from "./components/Dialog";

function App() {
    const [isOpen, setIsOpen] = useState(false);  
    return (
      <>
        <div style={{ textAlign: "center", marginTop: "50px" }}>
          <StarRating />
          <button onClick={() => setIsOpen(true)}> Open Dialog </button>
          {isOpen && ( <Dialog onClose={() => setIsOpen(false)} /> )}
        </div>
      </>
    );
}

export default App;
