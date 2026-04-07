export default function ListKeys(){
    const items =['Apple','Cherry','grapes'];
    return(
        <>
        <h1>List Example</h1>
        <ul>
            {items.map((item , index)=><li key={index}>{item}</li>)}
        </ul>
        </>
    );
  
}









//looping over the items 
//item -current element
//index - position of the element in the key array(0,1,2)
// key    - unique identifier for each list item (React needs this for performance)



//<ul>
//{items.map((item , index)=><li key={index}>{item}</li>)}
// </ul>
//{itms.map((items,index)=><li key={index}>{item}</li>)}