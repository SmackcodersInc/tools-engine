import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class DateTimePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showDateTimePickerComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="datetimepicker">Date Time Picker</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.dateTimePickerIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showDateTimePickerComponentFields) ? this.setState({showDateTimePickerComponentFields: false}) : this.setState({showDateTimePickerComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.dateTimePickerIndex, 0, {"field_name": "datetimepicker"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="link" name="link" style={{display: (this.state.showDateTimePickerComponentFields) ? "none" : "block"}} />
                {(this.state.showDateTimePickerComponentFields) ?
                <>
                    <label for="datetimepickerlabel">Field Label</label>
                    <input type="text" id="datetimepickerlabel" name="datetimepickerlabel" onChange={(event) => {this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="datetimepickername">Field Name</label>
                    <input type="text" id="datetimepickername" name="datetimepickername" onChange={(event) => {this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickername"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="datetimepickerrequired">Required</label>
                    <input type="checkbox" id="datetimepickerrequired" name="datetimepickerrequired" onClick={(event)=>{ this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}