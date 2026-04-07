import { useState,createContext,useContext } from "react";
const UserContext=createContext(null)
export default function UserContextExample(){
    const [user,setuser]=useState({name:"Kavya", email:"kavya@gmail.com"})
    return <UserContext value={{user,setuser}}>
        <>
            <Dashboard/>
        </>
    </UserContext>
    
}
function Dashboard(){
    const {user,setuser}=useContext(UserContext)
    return <div>
        <h3>Welcome To Simple Context Example</h3>
        <h3>Hi {user.name}</h3>
        <Profile/>
        <button onClick={()=>setuser ({name:"keerthi",email:"Keerthi@gmail.com"})}>Change User</button>
         </div>
}
function Profile(){
    const {user,setuser}=useContext(UserContext)
    return <div>
        <h4>Profile</h4>
        <p>Name:{user.name}</p>
        <p>Email:{user.email}</p>
    </div>
}

