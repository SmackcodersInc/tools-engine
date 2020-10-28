import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class TimePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTimePickerComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="timepicker">Time Picker</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.timePickerIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showTimePickerComponentFields) ? this.setState({showTimePickerComponentFields: false}) : this.setState({showTimePickerComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.timePickerIndex, 0, {"field_name": "timepicker"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="link" name="link" style={{display: (this.state.showTimePickerComponentFields) ? "none" : "block"}} />
                {(this.state.showTimePickerComponentFields) ?
                <>
                    <label for="timepickerlabel">Field Label</label>
                    <input type="text" id="timepickerlabel" name="timepickerlabel" onChange={(event) => {this.context.displayComponents[this.props.timePickerIndex]["timepickerlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="timepickername">Field Name</label>
                    <input type="text" id="timepickername" name="timepickername" onChange={(event) => {this.context.displayComponents[this.props.timePickerIndex]["timepickername"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="timepickerrequired">Required</label>
                    <input type="checkbox" id="timepickerrequired" name="timepickerrequired" onClick={(event)=>{ this.context.displayComponents[this.props.timePickerIndex]["timepickerrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}