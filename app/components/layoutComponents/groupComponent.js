import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class MessageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showGroupComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="group">Group</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.groupIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showGroupComponentFields) ? this.setState({showGroupComponentFields: false}) : this.setState({showGroupComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.groupIndex, 0, {"field_name": "group"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="group" name="group" style={{display: (this.state.showGroupComponentFields) ? "none" : "block"}} />
                {(this.state.showGroupComponentFields) ?
                <>
                    <label for="grouplabel">Field Label</label>
                    <input type="text" id="grouplabel" name="grouplabel" onChange={(event) => { this.context.displayComponents[this.props.groupIndex]["grouplabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="groupname">Field Name</label>
                    <input type="text" id="groupname" name="groupname" onChange={(event) => { this.context.displayComponents[this.props.groupIndex]["groupname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="grouprequired">Required</label>
                    <input type="checkbox" id="grouprequired" name="grouprequired" onClick={(event)=>{ this.context.displayComponents[this.props.groupIndex]["grouprequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}