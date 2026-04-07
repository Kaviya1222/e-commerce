import { useState } from "react";
export default function UseStateExample(){
        const [isVisible, setIsVisible] =useState(false);
        function handleClick(){
            setIsVisible (!isVisible);
    }


   return(
        <>
        <h1>Hooks-UseState</h1>
        <button onClick={handleClick}>Show Text</button>
        {isVisible && <p>This is Text That gets toggled!</p>}
        </>
    );
}





















// import { useState } from "react";
// export default function UseStateExample(){
//     const[visible,setvisible]=useState(true);
//     function handleclick(){
//         setvisible (!visible);
//     }


//     return(
//         <>
//         <h1>Use State</h1>
//         <button onClick={handleclick}>SHow</button>
//        {visible&& <p>gtfderyimbv</p>}
//         </>
//     );
// }








