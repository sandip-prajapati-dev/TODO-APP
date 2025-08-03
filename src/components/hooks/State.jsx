import { useState } from "react";

export const State = () => {
    const[count, setCount] = useState(0);
    console.log("parent component rendered");
    const handleButtonClick = () => {
        setCount(() => count + 1)
    }
    return(
        <>
        <section className="main-div">
        <h1>{count}</h1>
        <button onClick={handleButtonClick}>Increment</button>
        </section>
        <ChildComponent count={count}/>
            </>
    );
};

function ChildComponent({ count }) {
    console.log("child component rendered");
    return (
        <div className="main-div">
        <h2>Child Component - {count}</h2>
        </div>
    );
};
    