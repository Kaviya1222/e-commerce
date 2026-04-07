import React from "react";

export default class ClassComponent extends React.Component{
    render(){
        return(
            <>
            <h1>This is a Class Component</h1>
            </>
        )
    }
}
export class SubClass extends React.Component{
    render(){
        return(
            <h1>SubClass Component</h1>
        )
    }
}
export class Demo extends React.Component{
    render(){
        return(
            <h1>This is a SubClass Component</h1>
        );
    }
}




