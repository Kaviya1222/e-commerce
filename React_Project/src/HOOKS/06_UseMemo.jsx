import{ useMemo,useState } from "react"
const items = ["Apple","Banana","Orange","Grapes","Mango"]
export default function UseMemoExample(){
    const [search,setsearch] =useState("");
    const [counter,setcounter] =useState(0);
    const filterItems =useMemo(()=>{
        console.log("Filtering...")
        return items.filter((item)=>item.includes(search))
    },[search]) 
    return(
        <>
        <h1>UseMemo Example</h1>
        <input onChange={(e)=>setsearch(e.target.value)} type="text" placeholder="search fruits"/>
        <h3>Filtered Items:</h3>
        <ul>
           {filterItems.map(item => <li>{item}</li>)} 
        </ul>
        <h3>Count:{counter}</h3>
            <button onClick={()=>setcounter (state =>state +1)}>Increment</button>
        </>
    );
}














































