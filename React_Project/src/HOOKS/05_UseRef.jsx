import{useRef}from "react";
export default function UseRefExample(){
    const inputRef = useRef();
    const handleFocus = ()=>{
        inputRef.current.focus();
    }
    return(
        <>
        <h1>UseRef Example</h1>
        <input ref={inputRef} type="text" name="" id="" placeholder="click the button to focus" />
        <button onClick={handleFocus}>Focus the Element</button>
        </>
    );

}


// import { useRef } from "react";
// export default function UseRefExample(){
//     const inputref =useRef();
//     const handleclick =()=>{
//         inputref.current.focus();
//     }
//     return(
//         <>
//         <h1>UseRef Hook</h1>
//         <input ref={inputref} type="text" placeholder="Enter text" />
//         <button onClick={handleclick}>Focus element</button>
//         </>
//     );
// }

