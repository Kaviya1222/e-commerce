import { useState } from "react"
export default function EventHandling(){
    const [message, setMessage] =useState(" ");
    const handleChange =(event) =>{
        setMessage(event.target.value)
 }
 
         return<>
        <h1>Event Handling</h1>
        <p>{message}</p>
        <input type="text" onChange={handleChange} placeholder="Enter text" />
        </>
}



        






//message -current state value
//setmessage - function to update the state
//initially ,message is an empty string

//Event handler function for input change
//event.target.value - whatever user type in the input box
//setmessage updates 