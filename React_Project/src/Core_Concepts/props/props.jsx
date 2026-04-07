import { useState} from "react";

export default function PropsLimit(props){
    var [counting,setcounting]=useState(0);
    var clicking=()=>{
        if(props.limit >=counting )
    setcounting(counting +1)
    }
    
return(
<>
<h1>Props Example</h1>
<h2>counters {counting}</h2>
<button onClick={clicking} style={{backgroundColor:"purple",color:"white"}}>Increment</button>
</>
);
}