import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class TrueFalseComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTrueFalseComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            showCloseField: false,
            conditionalLogic: "no",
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
                    <label className="nopadding" for="truefalse"><i className="fa fa-check-circle float-left ml-3 mr-3" aria-hidden="true"></i><b>True/False: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseLabel"] : ""}</b></label><br></br>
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
                        onClick={(event) =>  {
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex].trueFalseName, this.props.repeaterRepeaterIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterTrueFalseIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    />
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {   
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterTrueFalseIndex, 0, {"field_name": "truefalse"}); 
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
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="truefalselabel"><b>Field Label</b></label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="truefalselabel" 
                                    placeholder="Field Label"
                                    name="truefalselabel"
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseLabel"] } 
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseLabel"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="truefalsename"><b>Field Name</b></label>
                            <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="truefalsename" 
                                    placeholder="Field Name"
                                    name="truefalsename"
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseName"] } 
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseName"]);
                                        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseName"] === undefined) {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseName"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="truefalserequired"><b>Mandatory</b></label>
                            <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="truefalserequired" 
                                    name="truefalserequired" 
                                    checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseRequired"] }
                                    onClick={(event)=>  { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseRequired"] = event.target.checked; 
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
                                <label for="truefalseinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                            className="form-control col-md-8" 
                                            id="truefalseinstructions" 
                                            name="truefalsetinstructions" 
                                            rows="4" 
                                            cols="25" 
                                            value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseInstructions"] }
                                            onChange={(event)=>  { 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseInstructions"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                    } 
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Message</b></label>
                                <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="textdefaultvalue"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseMessage"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseMessage"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    
                                                                }
                                                }
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Default</b></label>
                                <input 
                                    type="checkbox" 
                                    className="mt-1 ml-2"
                                    id="default" 
                                    name="default" 
                                    value="default" 
                                    checked = { this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseDefault"] }
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTrueFalseIndex]["trueFalseDefault"] = event.target.checked;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents);
                                                        
                                                    } 
                                            }
                                />
                            </div>
                        </div>
                    </div>
                </div>
                :""}
            </div>
            : "" 
        );
    }
}