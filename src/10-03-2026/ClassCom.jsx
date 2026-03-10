import React from 'react';

class ClassCom extends React.Component {
    constructor(){
        super();
        this.state={
            count:0
        }


    }
    render() {
        return (
            <div>
                <h1>Class Component</h1>
                <p>{this.state.count}</p>
                <button onClick={()=>this.setState({count:this.state.count+1})}>Click the button to increase the count</button>
            </div>
        );
    }
}

export default ClassCom;