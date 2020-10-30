import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class MessageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showMessageComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="message">Message</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.messageIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showMessageComponentFields) ? this.setState({showMessageComponentFields: false}) : this.setState({showMessageComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.messageIndex, 0, {"field_name": "message"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="message" name="message" style={{display: (this.state.showMessageComponentFields) ? "none" : "block"}} />
                {(this.state.showMessageComponentFields) ?
                <>
                    <label for="messagelabel">Field Label</label>
                    <input type="text" id="messagelabel" name="messagelabel" onChange={(event) => { this.context.displayComponents[this.props.messageIndex]["messagelabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="messagename">Field Name</label>
                    <input type="text" id="messagename" name="messagename" onChange={(event) => { this.context.displayComponents[this.props.messageIndex]["messagename"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="messagerequired">Required</label>
                    <input type="checkbox" id="messagerequired" name="messagerequired" onClick={(event)=>{ this.context.displayComponents[this.props.emailIndex]["messagerequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}