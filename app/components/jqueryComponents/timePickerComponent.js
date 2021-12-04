import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class TimePickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTimePickerComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomFieldStatus: false,
        }
    }

    async deleteCustomFields(deletedFieldIndex, fieldName){
        if(this.context.groupFields !== null) {
            this.context.groupFields.map(
                (fields, index) => {
                    if(fields.field_index === deletedFieldIndex) {
                        this.state.deletedCustomFieldStatus = true;
                        this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                    }
                }
            )
            if(this.state.deletedCustomFieldStatus) {
                var formData = new FormData();
                formData.set('action', 'smack_delete_field');
                formData.set('group_name', this.context.addNewFieldGroupPostName);
                formData.set('field_name', fieldName);
                try {
                    const response = await axios({
                        method: 'post',
                        url: ajaxurl,
                        data: formData,
                        config: { headers: { 'Content-Type': 'multipart/form-data' } }
                    });
                    console.log("Delete Field Response", response);
                }        
                catch(e) {
                    console.log("Exception", e);
                }
            }
        }
    }

    render() {
        return(
            <div className="row border rounded mx-auto my-auto" id="text">
                <div className="col-md-10 float-left nopadding"
                    style={{cursor: "pointer"}}
                    onClick={(event)=>{ 
                        if(this.state.showSmartView) {
                            this.setState({showSmartView: false})
                            this.setState({showAdvancedView: false})
                        }
                        else {
                            this.setState({showSmartView: true})
                        }
                    }
                }>
                    <label className="nopadding" for="timepicker"><i className="fa fa-hourglass-half float-left ml-3 mr-3" aria-hidden="true"></i><b>Time Picker: {(this.context.displayComponents[this.props.timePickerIndex]["timePickerLabel"] !== undefined) ? this.context.displayComponents[this.props.timePickerIndex]["timePickerLabel"] : ""}</b></label><br></br>
                </div>
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle px-2"  
                        aria-hidden="true" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.deleteCustomFields(this.context.displayComponents[this.props.timePickerIndex].field_index, this.context.displayComponents[this.props.timePickerIndex].timePickerName);
                                                this.context.displayComponents.splice(this.props.timePickerIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    />
                    {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1" 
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
                    /> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents.splice(this.props.timePickerIndex, 0, {"field_name": "timepicker"}); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    />
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="timepicker" 
                    name="timepicker" 
                    style={{display: (this.state.showTimePickerComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showTimePickerComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="timepickerlabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="timepickerlabel" 
                                placeholder="Field Label"
                                name="timepickerlabel" 
                                value={this.context.displayComponents[this.props.timePickerIndex]["timePickerLabel"]}
                                onChange={(event) => {
                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerLabel"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="timepickername"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="timepickername" 
                                placeholder="Field Name"
                                name="timepickername" 
                                value={this.context.displayComponents[this.props.timePickerIndex]["timePickerName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.timePickerIndex]["timePickerName"]);
                                    if(this.context.displayComponents[this.props.timePickerIndex]["timePickerName"] === "" || this.context.displayComponents[this.props.timePickerIndex]["timePickerName"] === undefined) {
                                        this.context.displayComponents[this.props.timePickerIndex]["timePickerName"] = this.context.displayComponents[this.props.timePickerIndex]["timePickerLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.timePickerIndex]["timePickerName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="timepickerrequired"><b>Mandatory</b></label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="timepickerrequired" 
                                name="timepickerrequired" 
                                cheecked={this.context.displayComponents[this.props.timePickerIndex]["timePickerRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.timePickerIndex]["timePickerRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>Advanced<i className="fa fa-angle-double-down fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>Advanced<i className="fa fa-angle-double-up fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : ""}
                            </span>
                    </div>
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="timepickerinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="timepickerinstructions" 
                                    name="timepickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.timePickerIndex]["timePickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.timePickerIndex]["timePickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Display Format</b></label>
                                <div className="col-md-8"> 
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="timepickergiadisplayformat" 
                                            value="timepickergiadisplayformat"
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
                                        <label className="ml-1 mr-1" for="timepickergiadisplayformat">4:27 pm</label>
                                        <input type="text" size="10" id="hourminutetimepickerdisplayformat" value="g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="timepickerhisdisplayformat" 
                                            value="timepickerhisdisplayformat"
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
                                        <label className="ml-1 mr-1" for="timepickerhisdisplayformat">16:27:21</label>
                                        <input type="text" size="10" id="hourminutesecondtimepickerdisplayformat" value="H:i:s" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="timepickercustomdisplayformat" 
                                            value="timepickercustomdisplayformat"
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
                                        <label className="ml-1 mr-1" for="timepickercustomdisplayformat">Custom</label>
                                        <input 
                                            type="text" 
                                            size="15"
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
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Return Format</b></label>
                                <div className="col-md-8">
                                    <div className="d-flex">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="timepickergiareturnformat" 
                                            value="timepickergiareturnformat"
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
                                        <label className="ml-1 mr-1" for="timepickergiareturnformat">4:27 pm</label>
                                        <input type="text" size="10" id="hourminutetimepickerdisplayformat" value="g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="timepickerhisreturnformat" 
                                            value="timepickerhisreturnformat"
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
                                        <label className="ml-1 mr-1" for="timepickerhisreturnformat">16:27:21</label>
                                        <input type="text" size="10" id="hourminutesecondtimepickerreturnformat" value="H:i:s" disabled={true} />
                                    </div>
                                    <div className="d-flex mt-1">
                                        <input 
                                            type="radio" 
                                            className="mt-1"
                                            id="timepickercustomreturnformat" 
                                            value="timepickercustomreturnformat"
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
                                        <label className="ml-1 mr-1" for="timepickercustomreturnformat">Custom</label>
                                        <input 
                                            type="text" 
                                            id="hourminutecustomreturnformat" 
                                            size="15"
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
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="timepickerconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="timepickerconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="timepickerconditionallogic" 
                                        name="timepickerconditionallogic" 
                                        value={this.context.displayComponents[this.props.timePickerIndex]["timePickerConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.timePickerIndex]["timePickerConditionalLogic"] = event.target.checked; 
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
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="timepickerwrapperattributeswidth" 
                                            name="timepickerwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.timePickerIndex]["googleMapWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="timepickerwrapperattributesclass" 
                                            name="timepickerwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesClass"] = event.target.value; 
                                                                this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="timepickerwrapperattributesid" 
                                            name="timepickerwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttiributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.timePickerIndex]["timePickerWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                    </div>
                                </div>
                            </div> */}
                            {/* <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showTimePickerComponentFields) ? 
                                                        this.setState({showTimePickerComponentFields: false}) : 
                                                        this.setState({showTimePickerComponentFields: true}); 
                                                }
                                        } 
                            >
                                Close Field
                            </button> */}
                        </div> 
                    </div>
                </div>
                : "" }  
            </div>
        );
    }
}