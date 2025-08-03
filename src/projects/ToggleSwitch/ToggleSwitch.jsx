// import { useState } from "react";
// import "./ToggleSwitch.css";
// import { IoIosSwitch } from "react-icons/io";
// import { PiUserSwitchFill } from "react-icons/pi";


// export const ToggleSwitch = () =>{
//     const [isOn, setIsOn] = useState(true);

//     const handleToggleSwitch = () =>{
//         setIsOn(!isOn);
//     }

//     const checkIson = isOn ? "on" : "off";
//     const toggleBGcolor = { backgroundColor: isOn ? "#4caf50" : "red" }
//     const changeColor = { color: isOn ? "#4caf50" : "red"}
//     return(
//         <>
//             <h1 style={{ color: "black",textAlign:"center"}}>Toggle Switch<IoIosSwitch style ={changeColor}/> <PiUserSwitchFill /></h1>
//         <div className="toggle-switch" style={toggleBGcolor}onClick={handleToggleSwitch}>
//             <div className={`switch ${checkIson}`}>
//                 <span className="switch-state">{checkIson}</span>
//             </div>
//         </div>
//         </>
//     );
// };