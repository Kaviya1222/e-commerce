export default function PropsExample(props){
return(
<>
<h1>Props Example</h1>
<p>{props.title}</p>
<p>This tech stack is based on {props.technology}</p>
   
</>
);
}
export function Welcome(props){
    return(
        <>
        <h1>Hello {props.name}</h1>
        </>
    );
}







