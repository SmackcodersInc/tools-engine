import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class MessageComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            messageFieldLabel: this.props.messageFieldLabel,
            messageFieldValue: this.props.messageFieldValue,               
        }    
    }

    render() {
        {console.log("Inside Message Field")}
        return(
            <div className="wp-ultimate-custom-fields" id="message">
                <label style={{fontWeight: "bold"}} for="text">{this.props.messageFieldLabel}</label><br></br>                
                {(this.state.messageFieldValue) !== "" ? <p>{this.state.messageFieldValue}</p> : ""}           
            </div>
        )
    }
}