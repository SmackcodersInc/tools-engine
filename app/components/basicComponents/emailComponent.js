import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class EmailComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showEmailComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="email">Email</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.emailIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showEmailComponentFields) ? this.setState({showEmailComponentFields: false}) : this.setState({showEmailComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.emailIndex, 0, {"field_name": "email"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="email" name="email" style={{display: (this.state.showEmailComponentFields) ? "none" : "block"}} />
                {(this.state.showEmailComponentFields) ?
                <>
                    <label for="emaillabel">Field Label</label>
                    <input type="text" id="emaillabel" name="emaillabel" onChange={(event) => { this.context.displayComponents[this.props.emailIndex]["emaillabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="emailname">Field Name</label>
                    <input type="text" id="emailname" name="emailname" onChange={(event) => { this.context.displayComponents[this.props.emailIndex]["emailname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="emailrequired">Required</label>
                    <input type="checkbox" id="emailrequired" name="emailrequired" onClick={(event)=>{ this.context.displayComponents[this.props.emailIndex]["emailrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}