import { useState } from "react";

export default function AppButton() {
    const [number, setNumber] = useState(0);

    const increaseNumber = () => {
        setNumber(number + 1);
    };

    const decreaseNumber = () => {
        setNumber(number - 1);
    };

    return (
      <div style={{ textAlign: "center", padding: 30 }}>
        <button onClick={decreaseNumber}>Decrease</button>
        <span style={{ padding: 10 }}>{number}</span>
        <button onClick={increaseNumber}>Increase</button>
      </div>
    )
}