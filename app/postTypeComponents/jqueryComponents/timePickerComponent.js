import 'rc-time-picker/assets/index.css';

import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import TimePicker from 'rc-time-picker';
import moment from 'moment';

export default class TimePickerComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            timeFieldLabel: this.props.timeFieldLabel,
            timeFieldName: this.props.timeFieldName,
            timeFieldValue: moment(),
            timeFieldValue: this.props.timeFieldValue,
            timeFieldDisplayFormat: this.props.timeFieldDisplayFormat,
            timeFieldInstructions: this.props.timeFieldInstructions,            
        }  
        this.onChange = this.onChange.bind(this);    
    }

    onChange(time) {
        console.log('time', time);
        this.setState({ timeFieldValue: time });
    }

    render() {
        {console.log("Inside TimePicker Field", this.state.timeFieldValue)}
        return(
            <div className="wp-ultimate-custom-fields" id="Timepicker">
                <label style={{fontWeight: "bold"}} for="Timepicker">{this.state.timeFieldLabel}</label><br></br>                
                {(this.state.timeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.timeFieldInstructions}</p> : ""}
                <TimePicker
                    id="Timepicker"
                    className='time-width'
                    selected={this.state.timeFieldValue}
                    name={this.state.timeFieldName} 
                   // value={this.state.timeFieldValue}
                    onChange={this.onChange}
                    defaultValue={moment(this.state.timeFieldValue, this.state.timeFieldDisplayFormat)}
                    format={this.state.timeFieldDisplayFormat}
                    //showSecond={false}
                    //use12Hours
                />
            </div>
        )
    }
}