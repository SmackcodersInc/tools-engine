import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class TimePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTimePickerComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="timepicker">Time Picker</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.timePickerIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                />
                <i className="fa fa-pencil float-right" 
                    aria-hidden="true" 
                    onClick={(event) => { 
                                            if(this.state.showCloseField) { 
                                                this.setState({showCloseField: false}); 
                                            } 
                                            else { 
                                                this.setState({showCloseField: true}); 
                                            } 
                                            (this.state.showTimePickerComponentFields) ? 
                                                this.setState({showTimePickerComponentFields: false}) : 
                                                this.setState({showTimePickerComponentFields: true})
                                        }
                            } 
                />
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.timePickerIndex, 0, {"field_name": "timepicker"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                />
                
                <input 
                    className="form-control" 
                    type="text" 
                    id="link" name="link" 
                    style={{display: (this.state.showTimePickerComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showTimePickerComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="timepickerlabel">Field Label</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="timepickerlabel" 
                                    name="timepickerlabel" 
                                    value={this.context.displayComponents[this.props.timePickerIndex]["timepickerlabel"]}
                                    onChange={(event) => {
                                                        this.context.displayComponents[this.props.timePickerIndex]["timepickerlabel"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="timepickername">Field Name</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="timepickername" 
                                    name="timepickername" 
                                    value={this.context.displayComponents[this.props.timePickerIndex]["timepickername"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.timePickerIndex]["timepickername"] = event.target.value; 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="timepickerrequired">Required</label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="timepickerrequired" 
                                    name="timepickerrequired" 
                                    value={this.context.displayComponents[this.props.timePickerIndex]["timepickerrequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.timePickerIndex]["timepickerrequired"] = event.target.checked; 
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="timepickerinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="timepickerinstructions" 
                                    name="timepickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.timePickerIndex]["timepickerinstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.timePickerIndex]["timepickerinstructions"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group">
                                <label for="timepickerrequired"><b>Required</b></label><br></br>
                                <label className="switch" for="timepickerrequired">
                                    <input 
                                        type="checkbox" 
                                        id="timepickerrequired" 
                                        name="timepickerrequired" 
                                        value={this.context.displayComponents[this.props.timePickerIndex]["timepickerrequired"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.timePickerIndex]["timepickerrequired"] = event.target.checked;  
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
                                            id="timepickergiadisplayformat" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedgiaDisplayFormat"]}
                                            checked={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedgiaDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerHourMinuteDisplayFormat"] = "g:i a"; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedgiaDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedhisDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="timepickergiadisplayformat">4:27 pm</label>
                                        <input type="text" id="hourminutetimepickerdisplayformat" value="g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="timepickerhisdisplayformat" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedhisDisplayFormat"]}
                                            checked={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedhisDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerHourMinuteDisplayFormat"] = "H:i:s"; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedhisDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedgiaDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="timepickerhisdisplayformat">16:27:21</label>
                                        <input type="text" id="hourminutesecondtimepickerdisplayformat" value="H:i:s" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="timepickercustomdisplayformat" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"]} 
                                            checked={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedhisDisplayFormat"] = false; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedgiaDisplayFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="timepickercustomdisplayformat">Custom</label>
                                        <input 
                                            type="text" 
                                            id="hourminutecustomdisplayformat" 
                                            placeholder={this.context.displayComponents[this.props.timePickerIndex]["timePickerHourMinuteDisplayFormat"]} 
                                            value={(this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"]) ? this.context.displayComponents[this.props.timePickerIndex]["timePickerHourMinuteDisplayFormat"] : ""} 
                                            onChange={(event) => { 
                                                                if(this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteDisplayFormat"]) { 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerHourMinuteDisplayFormat"] = event.target.value; 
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
                                            id="timepickergiareturnformat" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedgiaReturnFormat"]}
                                            checked={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedgiaReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerHourMinuteReturnFormat"] = "g:i a"; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedgiaReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedhisReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="timepickergiareturnformat">4:27 pm</label>
                                        <input type="text" id="hourminutetimepickerdisplayformat" value="g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="timepickerhisreturnformat" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedhisReturnFormat"]}
                                            checked={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedhisReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerHourMinuteReturnFormat"] = "H:i:s"; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedhisReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedgiaReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="timepickerhisreturnformat">16:27:21</label>
                                        <input type="text" id="hourminutesecondtimepickerreturnformat" value="H:i:s" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            id="timepickercustomreturnformat" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"]}
                                            checked={this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"]} 
                                            onClick={(event)=>{ 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedhisReturnFormat"] = false; 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedgiaReturnFormat"] = false;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        />
                                        <label for="timepickercustomreturnformat">Custom</label>
                                        <input 
                                            type="text" 
                                            id="hourminutecustomreturnformat" 
                                            placeholder={this.context.displayComponents[this.props.timePickerIndex]["timePickerHourMinuteReturnFormat"]} 
                                            value={(this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"]) ? this.context.displayComponents[this.props.timePickerIndex]["timePickerHourMinuteReturnFormat"] : ""} 
                                            onChange={(event) => { 
                                                                if(this.context.displayComponents[this.props.timePickerIndex]["timePickerCheckedCustomHourMinuteReturnFormat"]) { 
                                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerHourMinuteReturnFormat"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                } 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                        />
                                    </div>
                            </div>
                            <div className="form-group">
                                <label for="timepickerconditional"><b>Conditional Logic</b></label><br></br>
                                <label className="switch" for="timepickerconditionallogic">
                                <input 
                                    type="checkbox" 
                                    id="timepickerconditionallogic" 
                                    name="timepickerconditionallogic" 
                                    value={this.context.displayComponents[this.props.timePickerIndex]["timepickerconditionallogic"]}
                                    onClick={(event)=>{
                                                        this.context.displayComponents[this.props.timePickerIndex]["timepickerconditionallogic"] = event.target.checked;  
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
                                            id="timepickerwrapperattributeswidth" 
                                            name="timepickerwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timepickerwrapperattributeswidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.timePickerIndex]["timepickerwrapperattributeswidth"] =event.target.value; 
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
                                            id="timepickerwrapperattributesclass" 
                                            name="timepickerwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timepickerwrapperattributesclass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.timePickerIndex]["timepickerwrapperattributesclass"] = event.target.value; 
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
                                            id="timepickerwrapperattributesid" 
                                            name="timepickerwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timepickerwrapperattributesid"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.timePickerIndex]["timepickerwrapperattributesid"] =event.target.value; 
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
                        <button type="button" 
                                className="btn btn-light btn-sm border float-bottom text-center" 
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showTimePickerComponentFields) ? 
                                                        this.setState({showTimePickerComponentFields: false}) : 
                                                        this.setState({showTimePickerComponentFields: true}); 
                                                }
                                        } 
                        >Close Field
                        </button>
                    : "" }
            </div> 
        );
    }
}