import React from "react";

export class LifeCycle extends React.Component{
    constructor(){
        super();
        console.log("Constructor");
        
    }

    componentDidMount(){
        console.log("Mounting Phase");
        
    }
    componentDidUpdate(){
        console.log("Updating phase");
        
    }
    componentWillUnmount(){
        console.log("Removing from dom");
        
    }

    render(){
        return (
            <h1>React LifeCycle</h1>
        )
    }
}