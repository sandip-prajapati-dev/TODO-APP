// import ".\EV.css";
export const EventPropagation = () => {
    const handleGrandParent = () => {
        console.log("Grandparent clicked");
    };

    const handleParentClick = () => {
        console.log("Parent clicked");
    };

    const handleChildClick = (event) => {
        console.log(event);
        event.stopPropagation(); // Prevents the event from bubbling up to parent elements
        console.log("Child clicked");
    };
    return (
        <section className="main-div">
            <div className="grandparent" onClickCapture= {handleGrandParent}>
                <div className="parent" onClickCapture={handleParentClick}>
                    <button className="c-div" onClick={handleChildClick}>Child Div
                    </button>
                </div>
            </div>
        </section >
    );
};