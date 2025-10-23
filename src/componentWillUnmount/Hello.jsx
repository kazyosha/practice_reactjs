import { useEffect } from "react";

export default function Hello() {
    useEffect(() => {
        return () => {
            alert("Component is unmounting");
        };
    }, []);
    return (
        <h1>Hello, World!</h1>
    );
}