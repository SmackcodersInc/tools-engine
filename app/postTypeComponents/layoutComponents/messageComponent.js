import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class MessageComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            messageFieldLabel: this.props.messageFieldLabel,
            messageFieldValue: this.props.messageFieldValue,
            messageFieldEscapeHtml: this.props.messageFieldEscapeHtml,  
            messageFieldPageType: this.props.messageFieldPageType,        
        }    
    }

    returnHtml(){
        if(this.state.messageFieldEscapeHtml == 'true'){
            return <p dangerouslySetInnerHTML={{__html: this.state.messageFieldValue}}></p>;
        }
        else{
            return <p>{this.state.messageFieldValue}</p>;
        }
    }

    render() {
        {console.log("Inside Message Field")}
        return(
            <div className="wp-ultimate-custom-fields mb-3" id="message">
                <label style={{fontWeight: "bold"}} for="text">{this.props.messageFieldLabel}</label><br></br>                
                {(this.state.messageFieldValue) !== "" ?  this.returnHtml() : ""}           
            </div>
        )
    }
}