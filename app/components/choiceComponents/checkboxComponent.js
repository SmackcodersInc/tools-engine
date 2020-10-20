import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class CheckboxComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showCheckboxComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="checkbox">Checkbox</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.checkboxIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showCheckboxComponentFields) ? this.setState({showCheckboxComponentFields: false}) : this.setState({showCheckboxComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.checkboxIndex, 0, {"field_name": "checkbox"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="checkbox" name="checkbox" style={{display: (this.state.showCheckboxComponentFields) ? "none" : "block"}} />
                {(this.state.showCheckboxComponentFields) ?
                <>
                    <label for="checkboxlabel">Field Label</label>
                    <input type="text" id="checkboxlabel" name="checkboxlabel" onChange={(event) => {this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="checkboxname">Field Name</label>
                    <input type="text" id="checkboxname" name="checkboxname" onChange={(event) => {this.context.displayComponents[this.props.checkboxIndex]["checkboxname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="checkboxrequired">Required</label>
                    <input type="checkbox" id="checkboxrequired" name="checkboxrequired" onClick={(event)=>{ this.context.displayComponents[this.props.checkboxIndex]["checkboxrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}