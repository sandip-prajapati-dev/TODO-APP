import "./EV.css";
export const EventHandling = () =>{
    // function handleButtonClick() {
    //     alert("Hey I am onClick Event");

    const handleButtonClick = (event) => {
        console.log(event);
        console.log(event.target);
        console.log(event.type);
        
        alert("Hey I am onClick Event");
        };

const handleWelcomeUser = (User) =>{
    console.log(`Hey ${User}, Welcome`);
    
};
return(
    <>
   <button onClick={handleButtonClick}>Click me</button> 
   <br/>
    <button onClick={(event) => handleButtonClick(event)}>Click me 2 </button> 
    <br/>
    {/* this is fat arrow function */}
    <button onClick={(event) => console.log(event)}>Inline Function</button>;
    <br/>
    <button onClick={() => alert("Hey I am inline event function")}>Inline Arr fun
    </button>
    {/* <button onClick={handleWelcomeUser}>Click me</button> */}
    <button onClick={() => handleWelcomeUser("sandip")}>Click me</button>
    <button onClick={() => handleWelcomeUser("Ankit")}>Click me</button>
    
</>
);
};