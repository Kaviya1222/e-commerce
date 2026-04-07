import {useState} from "react";  //hooks

export default function StateExample(){

    const[count,setcount]=useState(0);
    console.log('Component rendered');
    const handleClick =()=>{
        setcount(count+1)
}

return(
    <>
    <h1>State Example</h1>
    <h3>Counter {count}</h3>
    <button onClick={handleClick} style={{backgroundColor:"red",color:"white"}}>Increment</button>
    
    </>
);
}
//definition
//count- current value
//setcount - function to  update value
//0 - Initial value





// export default function StateEg(){
//     const [counter,setcounter]=useState(0)
//     const handlerclicker=()=>{
//         setcounter(counter+1)

//     }
//     return(
        // <button onclick={handlerclicker}>Counting</button>

//     );
// }








