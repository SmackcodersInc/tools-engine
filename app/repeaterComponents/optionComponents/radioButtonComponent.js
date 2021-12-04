import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class RadioButtonComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRadioButtonComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            allowNullRadioButton: "no",
            conditionalLogic: "no",
            showCloseField: false ,
            deletedCustomSubFieldStatus: false,
        }
    }

    async deleteCustomSubFields(deletedFieldIndex, fieldName){
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.field_index === deletedFieldIndex) {
                    this.state.deletedCustomSubFieldStatus = true;
                    this.setState({deletedCustomSubFieldStatus: this.state.deletedCustomSubFieldStatus});
                }
            }
        )
        if(this.state.deletedCustomSubFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('group_name', this.context.addNewFieldGroupName);
            formData.set('field_name', fieldName);
            formData.set('type', 'group');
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


    componentDidMount(){
        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonVertical"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonVertical"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonHorizontal"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonLayout"] =  [   
                    {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonVertical"]},
                    {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonHorizontal"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
    }

    render() {
        return(
            (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length > 0) ?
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
                    <label className="nopadding" for="radiobutton"> <i className="fa fa-dot-circle-o float-left ml-3 mr-3" aria-hidden="true"></i> <b>Radio Button: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonLabel"] : ""}</b></label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex].radiobuttonName, this.props.repeaterRepeaterIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterRadioButtonIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    />
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterRadioButtonIndex, 0, {"field_name": "radiobutton"}); 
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
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-3 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonlabel"><b>Field Label</b></label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="radiobuttonlabel" 
                                    placeholder="Field Label"
                                    name="radiobuttonlabel"
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonLabel"] } 
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonLabel"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonname"><b>Field Name</b></label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="radiobuttonname" 
                                    placeholder="Field Name"
                                    name="radiobuttonname"
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonName"] } 
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonName"]);
                                        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonName"] === undefined) {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonName"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="radiobuttonrequired"><b>Mandatory</b></label>
                            <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="radiobuttonrequired" 
                                    name="radiobuttonrequired" 
                                    checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonRequired"] }
                                    onClick={(event)=>  { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonRequired"] = event.target.checked; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            } 
                            />
                            <br></br>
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
                                <label for="radiobuttoninstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea className="form-control col-md-8" 
                                            id="radiobuttoninstructions" 
                                            name="radiobuttoninstructions" 
                                            rows="4" 
                                            cols="25"
                                            value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonInstructions"] } 
                                            onChange={(event)=>  { 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonInstructions"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }} 
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Choices</b></label>
                                <textarea 
                                            className="form-control col-md-8"
                                            id="radiobuttonchoices" 
                                            rows="3"
                                            value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonChoices"] } 
                                            placeholder="Enter each choice on a new line."
                                            onChange={(event)=> {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonChoices"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    }
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Default Value</b></label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="radiobuttondefaultvalue"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonDefault"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonDefault"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                }
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Layout</b></label><br></br>
                                    <input 
                                        type="radio" 
                                        id="verticalradiobutton" 
                                        value="vericalradiobutton" 
                                        className="mr-2 my-auto"
                                        //checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] } 
                                        checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonVertical"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonVertical"] } 
                                        onClick={(event)=>  {
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonVertical"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonHorizontal"] = false; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonLayout"] =  [   
                                                                        {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonVertical"]},
                                                                        {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonHorizontal"]},
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; 
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="verticalradiobutton">Vertical</label>
                                    <input 
                                            type="radio" 
                                            className="mr-2 ml-2 my-auto"
                                            id="horizontalradiobutton" 
                                            value="horizontalradiobutton" 
                                            checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonHorizontal"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked){ 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonHorizontal"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonVertical"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterRadioButtonIndex]["radiobuttonHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; this.context.setLayoutRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"]); 
                                                                    } 
                                                                }
                                                    } 
                                    />
                                    <label className="my-auto" for="horizontalradiobutton">Horizontal</label>
                            </div>
                        </div>   
                    </div>
                </div>
                : "" } 
            </div>
            : "" 
        );
    }
}																																																																																																																																																																																																																																																																							