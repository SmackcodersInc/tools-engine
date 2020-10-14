import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class TextFieldComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTextComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="textfield">Text Field</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.textFieldIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showTextComponentFields) ? this.setState({showTextComponentFields: false}) : this.setState({showTextComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.textFieldIndex, 0, {"field_name": "textfield"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="textfield" name="textfield" style={{display: (this.state.showTextComponentFields) ? "none" : "block"}} />
                {(this.state.showTextComponentFields) ?
                <>
                    <label for="textfieldlabel">Field Label</label>
                    <input type="text" id="textfieldlabel" name="textfieldlabel" onChange={(event) => { this.context.displayComponents[this.props.textFieldIndex]["textfieldlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="textfieldname">Field Name</label>
                    <input type="text" id="textfieldname" name="textfieldname" onChange={(event) => { this.context.displayComponents[this.props.textFieldIndex]["textfieldname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="textfieldrequired">Required</label>
                    <input type="checkbox" id="textfieldrequired" name="textfieldrequired" onClick={(event)=>{ this.context.displayComponents[this.props.textFieldIndex]["textfieldrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}