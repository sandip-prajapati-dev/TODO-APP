export const EventProps = () =>{
    const HandleWelcomeuser = (user) =>{
    alert(`Hey, ${user}`);
};
const handleHover  = () =>{
    alert(`Hey, Thanks for hovering me!`);
};

return(
    <>
    <Welcomeuser
    onClick={() => HandleWelcomeuser("sandip")}
    onMouseEnter={handleHover}
    />
    </>
);
};
const Welcomeuser = (props) =>{
    const { onClick, onMouseEnter } = props;
    const handleGreeting = () => {
        alert("Hello user, Welcome!");
        props.onclick();
    };
    return(
        <>
        <button onClick={onClick}>Click</button>
        <button onMouseEnter={onMouseEnter}>Hover me</button>
        <button onClick={handleGreeting}>Greeting</button>
        </>
    );
}