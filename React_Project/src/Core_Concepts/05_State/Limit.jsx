import { useState } from "react";  //hooks
export default function StateLimit(){
    var maxlimit=-5
    var minlimit= 5
    const[count,setcount]=useState(0);
    console.log('Component rendered');
    const handleClick =()=>{
        if(minlimit >= count){
        setcount(count +1)
        }
}
    const handle=()=>{
        if(maxlimit <= count){
           setcount(count -1)
        }
}
return(
    <>
    <h1>State Example</h1>
    <h3>Counter {count}</h3>
    <button onClick={handleClick}style={{backgroundColor:"red",color:"white"}}>Increment</button>
    <button onClick={handle}style={{backgroundColor:"red",color:"white"}}>Decrement</button>
    </>
);
}
















