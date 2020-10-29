import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class MessageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTabComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="tab">Tab</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.tabIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showTabComponentFields) ? this.setState({showTabComponentFields: false}) : this.setState({showTabComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.tabIndex, 0, {"field_name": "tab"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="tab" name="tab" style={{display: (this.state.showTabComponentFields) ? "none" : "block"}} />
                {(this.state.showTabComponentFields) ?
                <>
                    <label for="tablabel">Field Label</label>
                    <input type="text" id="tablabel" name="tablabel" onChange={(event) => { this.context.displayComponents[this.props.tabIndex]["tablabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="tabname">Field Name</label>
                    <input type="text" id="tabname" name="tabname" onChange={(event) => { this.context.displayComponents[this.props.tabIndex]["tabname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="tabrequired">Required</label>
                    <input type="checkbox" id="tabrequired" name="tabrequired" onClick={(event)=>{ this.context.displayComponents[this.props.tabIndex]["tabrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}