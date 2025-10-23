import { useEffect, useState } from "react";

export default function AppColor() {
    const [color, setColor] = useState("red");

    useEffect(() => {
        const timer = setTimeout(() => {
            setColor(color === "red" ? "blue" : "red");
}, 1000);
        return () => clearTimeout(timer);
    }, [color]);

  return (
        <div>
            <div
                style={{
                    backgroundColor: color,
                    paddingTop: 20,
                    width: 400,
                    height: 80,
                    margin: "auto"
                }}
            />
        </div>
    );
}