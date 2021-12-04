import React, { Component } from 'react';
//import { stripDiacritics } from 'react-select/src/diacritics';
import { AppContext } from '../../context.js';


export default class MessageComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = { 
            messageFieldData: JSON.parse(this.props.messageFieldParams),     
        }    
    }

    componentDidUpdate(prevProps){
        if (prevProps.messageFieldParams !== this.props.messageFieldParams) {
            this.setState({messageFieldData: JSON.parse(this.props.messageFieldParams)})
        }
    }

    returnHtml(){
        if(this.state.messageFieldData.field_escapehtml == 'true'){
            return <div dangerouslySetInnerHTML={{__html: this.state.messageFieldData.field_value}}></div>;
        }
        else{
            return <div>{this.state.messageFieldData.field_value}</div>;
        }
    }

    render() {
        return(
            <div className="tools-engine mb-3" id="message">
                <label style={{fontWeight: "bold"}} for="text">{this.state.messageFieldData.field_label}</label><br></br>                
                {(this.state.messageFieldData.field_value) !== "" ?  this.returnHtml() : ""}           
            </div>
        )
    }
}