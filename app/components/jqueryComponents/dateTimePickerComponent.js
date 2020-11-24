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
                                <label for="datetimepickerlabel">Field Label</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="datetimepickerlabel" 
                                    name="datetimepickerlabel" 
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerlabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerlabel"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="datetimepickername">Field Name</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="datetimepickername" 
                                    name="datetimepickername" 
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickername"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickername"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="datetimepickerrequired">Required</label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="datetimepickerrequired" 
                                    name="datetimepickerrequired" 
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerrequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerrequired"] = event.target.checked; 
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
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerinstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerinstructions"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group">
                                <label for="datetimepickerrequired"><b>Required</b></label><br></br>
                                <label className="switch" for="datetimepickerrequired">
                                    <input 
                                        type="checkbox" 
                                        id="datetimepickerrequired" 
                                        name="datetimepickerrequired" 
                                        value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerrequired"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerrequired"] = event.target.checked;  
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
                                <label><b>Display Format</b></label>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="datetimepickerdmydisplayformat" 
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearDisplayFormat"]}
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearDisplayFormat"] = "d/m/y g:i a"; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearDisplayFormat"]}
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearDisplayFormat"] = "m/d/y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearDisplayFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearDisplayFormat"] = false;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearDisplayFormat"]}
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearDisplayFormat"] = "F j, Y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearDisplayFormat"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateDisplayFormat"]}
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearDisplayFormat"] = "Y-m-d H:i s";  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearDisplayFormat"] = false;
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearDisplayFormat"] = false;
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearDisplayFormat"]}
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearDisplayFormat"] = false;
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
                                            placeholder={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearDisplayFormat"]} 
                                            value={(this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearDisplayFormat"]) ? this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearDisplayFormat"] : ""} 
                                            onChange={(event) => { 
                                                                if(this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearDisplayFormat"]) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearDisplayFormat"] = event.target.value; 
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearReturnFormat"]}
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearReturnFormat"] = "d/m/y g:i a"; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearReturnFormat"]} 
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearReturnFormat"] = "m/d/y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearReturnFormat"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearReturnFormat"] = false;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearReturnFormat"]}
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearReturnFormat"] = "F j, Y g:i a"; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearReturnFormat"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateReturnFormat"]} 
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearReturnFormat"] = "Y-m-d H:i s";  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearReturnFormat"] = false;
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearReturnFormat"] = false;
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearReturnFormat"]}
                                            checked={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {  
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedYearMonthDateReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedDateMonthYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedMonthDateYearReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedFullMonthDayYearReturnFormat"] = false;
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
                                            placeholder={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearReturnFormat"]} 
                                            value={(this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearReturnFormat"]) ? this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearReturnFormat"] : ""} 
                                            onChange={(event) => { 
                                                                if(this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerCheckedCustomDateMonthYearReturnFormat"]) { 
                                                                    this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerDateMonthYearReturnFormat"] = event.target.value; 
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
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerWeekStartsOn"]} 
                                    options={this.optionsWeeks} 
                                    onChange={ (value) => { 
                                                            this.context.displayComponents[this.props.dateTimePickerIndex]["datetimePickerWeekStartsOn"] = value; 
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
                                    value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerconditionallogic"]}
                                    onClick={(event)=>{
                                                        this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerconditionallogic"] = event.target.checked;  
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerwrapperattributeswidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerwrapperattributeswidth"] =event.target.value; 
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerwrapperattributesclass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerwrapperattributesclass"] = event.target.value; 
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
                                            value={this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerwrapperattributesid"]}
                                            onChange={(event)=>{    
                                                                this.context.displayComponents[this.props.dateTimePickerIndex]["datetimepickerwrapperattributesid"] =event.target.value; 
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