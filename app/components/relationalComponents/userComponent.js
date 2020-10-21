import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class UserComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showUserComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="user">User</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.userIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showUserComponentFields) ? this.setState({showUserComponentFields: false}) : this.setState({showUserComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.userIndex, 0, {"field_name": "user"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="" name="user" style={{display: (this.state.showUserComponentFields) ? "none" : "block"}} />
                {(this.state.showUserComponentFields) ?
                <>
                    <label for="userlabel">Field Label</label>
                    <input type="text" id="userlabel" name="userlabel" onChange={(event) => {this.context.displayComponents[this.props.userIndex]["userlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="username">Field Name</label>
                    <input type="text" id="username" name="username" onChange={(event) => {this.context.displayComponents[this.props.userIndex]["username"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="userrequired">Required</label>
                    <input type="checkbox" id="userrequired" name="userrequired" onClick={(event)=>{ this.context.displayComponents[this.props.userIndex]["userrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}