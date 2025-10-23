export default function Home({onlogout}) {
    return (
        <div style={{textAlign: "center"}}>
        <h1>Welcome to the Home Page</h1>
        <button onClick={onlogout}>Logout</button>
        </div>
    );
}