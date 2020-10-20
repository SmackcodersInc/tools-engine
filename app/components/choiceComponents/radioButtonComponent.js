import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class RadioButtonComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRadioButtonComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="radiobutton">Radio Button</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.radioButtonIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showRadioButtonComponentFields) ? this.setState({showRadioButtonComponentFields: false}) : this.setState({showRadioButtonComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.radioButtonIndex, 0, {"field_name": "radiobutton"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="radiobutton" name="radiobutton" style={{display: (this.state.showRadioButtonComponentFields) ? "none" : "block"}} />
                {(this.state.showRadioButtonComponentFields) ?
                <>
                    <label for="radiobuttonlabel">Field Label</label>
                    <input type="text" id="radiobuttonlabel" name="radiobuttonlabel" onChange={(event) => {this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="radiobuttonname">Field Name</label>
                    <input type="text" id="radiobuttonname" name="radiobuttonname" onChange={(event) => {this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="radiobuttonrequired">Required</label>
                    <input type="checkbox" id="radiobuttonrequired" name="radiobuttonrequired" onClick={(event)=>{ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}