import { useEffect,useState } from "react";
export default function UseEffect(){
    const [data,setData]=useState(null);
    const[loading,setloading]=useState(false);
    const[error,setError]=useState(null);

    function fetchposts(){
        setloading(true);
        fetch('https://jsonplaceholder.typicode.com/posts')
        .then((response)=> response.json())
        .then((data)=>{
            setData(data)
            setloading(false);
        })
        .catch((error)=>{
            setError (error)
            setloading(false);
        })
    }
    useEffect(()=>{
        fetchposts();
},[])


    if(loading) return <div>Loading.....</div>
    if(error) return <div>{error.message}</div>

    return(
        <>
        <h2 style={{marginBottom:10}}>UseEffect Example</h2>
        <h2>Fetched Data:</h2>
        <button onClick={fetchposts}>Fetch</button>
        <ul>
            {data && data.map((item)=>{

                return <li key={item.id}>
                    <h2>{item.title}</h2>
                    <p>{item.body}</p>
                </li>
            })}
        </ul>
        </>

    );
}






