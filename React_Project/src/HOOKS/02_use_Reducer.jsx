import { useReducer } from "react";
const initialstate = {count:0}
function reducer(State,action){
    switch(action.type){
        case 'increment':
            return {count: State.count +1}
        case 'decrement':
            return  {count:State.count -1}
            default:
                break;
    }
}
export default function UseReducer(){
    const [State,dispatch] = useReducer(reducer,initialstate)
    return(
        <>
        <h1 style={{marginBottom :10}}>UseReducer Example</h1>
        <h2>Count:{State.count}</h2>
        <button onClick={()=>dispatch({type:"increment"})}>Increment</button>
         <button onClick={()=>dispatch({type:"decrement"})}>Decrement</button>
        </>
        );
}










// import { useReducer } from "react";
// const initialstate={count:0}
// function reducer(State,action){
// switch(action.type){
//     case'Increment':
//     return {count:state.count +1}
//     case 'Decrement':
//     return {count:state.count -1}
//     default :
//     break;
// }
// }
// export default function UseReducer(){
//     const [state,dispatch] = useReducer(reducer,initialstate)
//     return(
//         <>
//         <button onClick={()=>dispatch({type:"increment"})}>Increment</button>
//         <button onClick={()=>dispatch({type:"decrement"})}>Decrement</button>
//         </>
//     );
// }


// import { useReducer } from "react";
// const initialstate ={count:0}
// function reducer(State,action){
//     switch(action.type){
//         case 'increment':
//             return{count:State.count+1}
//         case 'Decrement':
//             return {count:State.count-1}
//         default:
//             break;
// }
// }
// export default function UseReducerExample(){
//     const[state,dispatch]=useReducer(reducer,initialstate)

//     return(
//         <>
//         <h1>UseReducer Example</h1>
//         <button onClick={()=>dispatch({type:'increment'})}>incrementt</button>
//         <button onClick={()=>dispatch({type:'Decrement'})}>Decrement</button>
//         </>
//          );
   
// }

 





