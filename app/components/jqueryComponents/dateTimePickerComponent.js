import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';

export default class DateTimePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showDateTimePickerComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        },
        this.optionsWeeks = [
            {
                options: [
                    { label: "Sunday", value: "Sunday"},
                    { label: "Monday", value: "Monday"},
                    { label: "Tuesday", value: "Tuesday"},
                    { label: "Wednesday", value: "Wednesday"},
                    { label: "Thursday", value: "Thursday"},
                    { label: "Friday", value: "Friday"}
                ]
            }
        ];
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="datetimepicker">Date Time Picker</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.dateTimePickerIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <i className="fa fa-pencil float-right" 
                    aria-hidden="true" 
                    onClick={(event) => { 
                                        if(this.state.showCloseField) { 
                                            this.setState({showCloseField: false}); 
                                        } 
                                        else { 
                                            this.setState({showCloseField: true}); 
                                        } 
                                        (this.state.showDateTimePickerComponentFields) ? 
                                            this.setState({showDateTimePickerComponentFields: false}) : 
                                            this.setState({showDateTimePickerComponentFields: true})
                                    }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.dateTimePickerIndex, 0, {"field_name": "datetimepicker"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="link" 
                    name="link" 
                    style={{display: (this.state.showDateTimePickerComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showDateTimePickerComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="datetimepickerlabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="datetimepickerlabel" 
                                    name="datetimepickerlabel" 
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="datetimepickername"><b>Field Name</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="datetimepickername" 
                                    name="datetimepickername" 
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="datetimepickerrequired"><b>Required</b></label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="datetimepickerrequired" 
                                    name="datetimepickerrequired" 
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="datetimepickerinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="datetimepickerinstructions" 
                                    name="datetimepickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group">
                                <label><b>Display Format</b></label>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickerdmydisplayformat" 
                                            value="datetimepickerdmydisplayformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "d/m/y g:i a"; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="datetimepickerdmydisplayformat">21/03/2020 1:51 pm</label>
                                        <input type="text" id="datemonthyeardatetimepickerdisplayformat" value="d/m/y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickermdydisplayformat" 
                                            value="datetimepickermdydisplayformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "m/d/y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="datetimepickermdydisplayformat">03/21/2020 1:51pm</label>
                                        <input type="text" id="monthdateyeardatetimepickerdisplayformat" value="m/d/y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickerfjydisplayformat" 
                                            value="datetimepickerfjydisplayformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "F j, Y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="datetimepickerfjydisplayformat">March 21, 2020 1:51pm</label>
                                        <input type="text" id="fullmonthdayyeardatetimepickerdisplayformat" value="F j, Y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickerymddisplayformat" 
                                            value="datetimepickerymddisplayformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = "Y-m-d H:i s";  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false;
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="datetimepickerymddisplayformat">2020-03-21 13:51:48</label>
                                        <input type="text" id="yearmonthdaydatetimepickerdisplayformat" value="Y-m-d H:i s" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickercustomdisplayformat" 
                                            value="datetimepickercustomdisplayformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearDisplayFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="datetimepickercustomdisplayformat">custom</label>
                                        <input 
                                            type="text" 
                                            id="datemonthyearcustomdisplayformat" 
                                            placeholder={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"]} 
                                            value={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"]) ? this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] : ""} 
                                            onChange={(event) => { 
                                                                if(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearDisplayFormat"]) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearDisplayFormat"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                } 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                        />
                                    </div>
                            </div>
                            <div className="form-group">
                                <label><b>Return Format</b></label>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickerdmyreturnformat" 
                                            value="datetimepickerdmyreturnformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "d/m/y g:i a"; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="datetimepickerdmyreturnformat">21/03/2020 1:51 pm</label>
                                        <input type="text" id="datemonthyeardatetimepickereturnformat" value="d/m/y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickermdyreturnformat" 
                                            value="datetimepickermdyreturnformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "m/d/y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="datetimepickermdyreturnformat">03/21/2020 1:51pm</label>
                                        <input type="text" id="monthdateyeardatetimepickerreturnformat" value="m/d/y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickerfjyreturnformat" 
                                            value="datetimepickerfjyreturnformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "F j, Y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="datetimepickerfjyreturnformat">March 21, 2020 1:51pm</label>
                                        <input type="text" id="fullmonthdayyeardatetimepickerreturnformat" value="F j, Y g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickerymdreturnformat" 
                                            value="datetimepickerymdreturnformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = "Y-m-d H:i s";  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false;
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="datetimepickerymdreturnformat">2020-03-21 13:51:48</label>
                                        <input type="text" id="yearmonthdaydatetimepickerreturnformat" value="Y-m-d H:i s" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickercustomreturnformat" 
                                            value="datetimepickercustomreturnformat"
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedFullMonthDayYearReturnFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="datetimepickercustomreturnformat">custom</label>
                                        <input 
                                            type="text" 
                                            id="datemonthyearcustomreturnformat" 
                                            placeholder={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"]} 
                                            value={(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"]) ? this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] : ""} 
                                            onChange={(event) => { 
                                                                if(this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerCheckedCustomDateMonthYearReturnFormat"]) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerDateMonthYearReturnFormat"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                } 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                        />
                                    </div>
                            </div>
                            <div className="form-group">
                                <label><b>Week Starts On</b></label>
                                <Select 
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWeekStartsOn"]} 
                                    options={this.optionsWeeks} 
                                    onChange={ (value) => { 
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWeekStartsOn"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }>
                                </Select>   
                            </div>
                            <div className="form-group">
                                <label for="datetimepickerconditional"><b>Conditional Logic</b></label><br></br>
                                <label className="switch" for="datetimepickerconditionallogic">
                                <input 
                                    type="checkbox" 
                                    id="datetimepickerconditionallogic" 
                                    name="datetimepickerconditionallogic" 
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerConditionalLogic"]}
                                    onClick={(event)=>{
                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerConditionalLogic"] = event.target.checked;  
                                                        console.log("Display Components", this.context.displayComponents);
                                                        if(event.target.checked) { 
                                                            this.setState({toggleDisplay: "yes"}); 
                                                        } 
                                                        else {
                                                            this.setState({toggleDisplay: "no"}); 
                                                        }
                                                    }
                                            }
                                />
                                <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                                </label>
                            </div>
                            <div className="form-group">   
                                <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="datetimepickerwrapperattributeswidth" 
                                            name="datetimepickerwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="datetimepickerwrapperattributesclass" 
                                            name="datetimepickerwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesClass"] = event.target.value; 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="datetimepickerwrapperattributesid" 
                                            name="datetimepickerwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesId"]}
                                            onChange={(event)=>{    
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.dateTimePickerIndex]["dateTimePickerWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>             
                : "" }
                {(this.state.showCloseField) ?
                    <button 
                        type="button" 
                        className="btn btn-light btn-sm border float-bottom text-center" 
                        onClick={(event)=>{ 
                                            this.setState({ showCloseField: false}); 
                                            (this.state.showDateTimePickerComponentFields) ? 
                                                this.setState({showDateTimePickerComponentFields: false}) : 
                                                this.setState({showDateTimePickerComponentFields: true}); 
                                        }
                                } 
                    >
                        Close Field
                    </button>
                : "" }
            </div> 
        );
    }
}