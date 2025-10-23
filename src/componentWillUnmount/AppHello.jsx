import { useState} from "react";
import Hello from "./Hello.jsx";
export default function AppHello() {
    const [show, setShow] =  useState(true);

    return (
        <div style={{textAlign: "center", marginTop: 50}}>
            {show && <Hello />}
            <br />
             <button onClick={() => setShow(false)}>Delete the component</button>
        </div>
    );
}
   