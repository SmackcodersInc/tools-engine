import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class MessageComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            // messageFieldLabel: this.state.messageFieldData.field_label,
            // messageFieldValue: this.props.messageFieldValue,
            // messageFieldEscapeHtml: this.props.messageFieldEscapeHtml,  
            // messageFieldPageType: this.props.messageFieldPageType,   
            messageFieldData: JSON.parse(this.props.messageFieldParams),     
        }    
    }

    returnHtml(){
        if(this.state.messageFieldData.field_escapehtml == 'true'){
            return <p dangerouslySetInnerHTML={{__html: this.state.messageFieldData.field_value}}></p>;
        }
        else{
            return <p>{this.state.messageFieldData.field_value}</p>;
        }
    }

    render() {
        {console.log("Inside Message Field")}
        return(
            <div className="tools-engine mb-3" id="message">
                <label style={{fontWeight: "bold"}} for="text">{this.state.messageFieldData.field_label}</label><br></br>                
                {(this.state.messageFieldData.field_value) !== "" ?  this.returnHtml() : ""}           
            </div>
        )
    }
}