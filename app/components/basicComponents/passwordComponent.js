import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class PasswordComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showPasswordComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="password">Password</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.passwordIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showPasswordComponentFields) ? this.setState({showPasswordComponentFields: false}) : this.setState({showPasswordComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.passwordIndex, 0, {"field_name": "password"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="password" name="password" style={{display: (this.state.showPasswordComponentFields) ? "none" : "block"}} />
                {(this.state.showPasswordComponentFields) ?
                <>
                    <label for="passwordlabel">Field Label</label>
                    <input type="text" id="passwordlabel" name="passwordlabel" onChange={(event) => { this.context.displayComponents[this.props.passwordIndex]["passwordlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="passwordname">Field Name</label>
                    <input type="text" id="passwordname" name="passwordname" onChange={(event) => { this.context.displayComponents[this.props.passwordIndex]["passwordname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="passwordrequired">Required</label>
                    <input type="checkbox" id="passwordrequired" name="passwordrequired" onClick={(event)=>{ this.context.displayComponents[this.props.passwordIndex]["passwordrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}