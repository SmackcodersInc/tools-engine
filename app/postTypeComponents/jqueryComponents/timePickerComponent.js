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
            timeFieldPageType: this.props.timeFieldPageType,             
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
            (this.state.timeFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="Timepicker">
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
            :
            (this.state.timeFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="Timepicker">{this.state.timeFieldLabel}</th>               
                    {(this.state.timeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.timeFieldInstructions}</p> : ""}
                    <td>
                        <TimePicker
                            id="Timepicker"
                            className='regular-text'
                            selected={this.state.timeFieldValue}
                            name={this.state.timeFieldName} 
                        // value={this.state.timeFieldValue}
                            onChange={this.onChange}
                            defaultValue={moment(this.state.timeFieldValue, this.state.timeFieldDisplayFormat)}
                            format={this.state.timeFieldDisplayFormat}
                            //showSecond={false}
                            //use12Hours
                        />
                    </td>
                </tr>
            </table>
            :
            (this.state.timeFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="Timepicker">
                <label style={{fontWeight: "bold"}} for="Timepicker">{this.state.timeFieldLabel}</label>             
                {(this.state.timeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.timeFieldInstructions}</p> : ""}
                <TimePicker
                    id="Timepicker"
                    className='regular-text'
                    style={{width:"23em"}}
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
            :
            (this.state.timeFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="Timepicker">{this.state.timeFieldLabel}</th>               
                    {(this.state.timeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.timeFieldInstructions}</p> : ""}
                    <td>
                        <TimePicker
                            id="Timepicker"
                            className='regular-text'
                            style={{width:"39em"}}
                            selected={this.state.timeFieldValue}
                            name={this.state.timeFieldName} 
                        // value={this.state.timeFieldValue}
                            onChange={this.onChange}
                            defaultValue={moment(this.state.timeFieldValue, this.state.timeFieldDisplayFormat)}
                            format={this.state.timeFieldDisplayFormat}
                            //showSecond={false}
                            //use12Hours
                        />
                    </td>
                </tr>
            </table>
            :
            <div>

            </div>
        )
    }
}