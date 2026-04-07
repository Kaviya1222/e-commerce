export default function SimpleForm(){
    const handleSubmit =(event) =>{
        event.preventDefault()
        console.log(event.target.name.value)
        console.log(event.target.Email.value)
    }
    return( 
    <>
    <h1>Simple Form</h1>
    <form onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Enter your name"/>
        <input type="text" name="Email" placeholder="Enter your Email" />
        <button type="submit" style={{backgroundColor:"red"}}>Submit</button>
    </form>
    </>
    )
}





















//Function to handle form Submition
//event.preventDefault() - prevents Default browserrefresh after submission
//event.target.name.value - get the value entered in name input
//event.target.email.value - get the value entered in email input
//element with onsubmit event handler

