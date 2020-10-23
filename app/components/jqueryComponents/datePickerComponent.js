import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class DatePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showDatePickerComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="datepicker">Date Picker</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.datePickerIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showDatePickerComponentFields) ? this.setState({showDatePickerComponentFields: false}) : this.setState({showDatePickerComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.datePickerIndex, 0, {"field_name": "datepicker"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="link" name="link" style={{display: (this.state.showDatePickerComponentFields) ? "none" : "block"}} />
                {(this.state.showDatePickerComponentFields) ?
                <>
                    <label for="datepickerlabel">Field Label</label>
                    <input type="text" id="datepickerlabel" name="datepickerlabel" onChange={(event) => {this.context.displayComponents[this.props.datePickerIndex]["datepickerlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="datepickername">Field Name</label>
                    <input type="text" id="datepickername" name="datepickername" onChange={(event) => {this.context.displayComponents[this.props.datePickerIndex]["datepickername"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="datepickerrequired">Required</label>
                    <input type="checkbox" id="datepickerrequired" name="datepickerrequired" onClick={(event)=>{ this.context.displayComponents[this.props.datePickerIndex]["datepickerrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}