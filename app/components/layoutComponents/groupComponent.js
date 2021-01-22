import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Index from '../index.js';
import axios from 'axios';

export default class GroupComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showGroupComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false,
            showSubField: false,
            showSmartView: false,
            showAdvancedView: false,
            deletedCustomFieldStatus: false,
        }
    }

    async deleteCustomFields(deletedFieldIndex, fieldName){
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
            formData.set('group_name', this.context.addNewFieldGroupName);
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
                    <label className="nopadding" for="group"><i className="fa fa-users float-left ml-3 mr-3" aria-hidden="true"></i> <b>Group: {(this.context.displayComponents[this.props.groupFieldIndex]["groupLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupLabel"] : ""}</b></label><br></br>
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
                                                this.deleteCustomFields(this.context.displayComponents[this.props.groupFieldIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex].groupName);
                                                this.context.displayComponents.splice(this.props.groupFieldIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1" 
                        aria-hidden="true" 
                        onClick={(event) => { 
                                            if(this.state.showCloseField) { 
                                                this.setState({showCloseField: false}); 
                                            } 
                                            else { 
                                                this.setState({showCloseField: true}); 
                                            } 
                                            (this.state.showGroupComponentFields) ? 
                                                this.setState({showGroupComponentFields: false}) : 
                                                this.setState({showGroupComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents.splice(this.props.groupFieldIndex, 0, {"field_name": "group"}); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="group" 
                    name="group" 
                    style={{display: (this.state.showGroupComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showGroupComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-3 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="grouplabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="grouplabel" 
                                name="grouplabel"
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupLabel"]} 
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="groupname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="groupname" 
                                placeholder="Field Name"
                                name="groupname" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="grouprequired">Mandatory</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="grouprequired" 
                                name="grouprequired"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupRequired"] = event.target.checked;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>------------------Advanced </span>
                            {(!this.state.showAdvancedView) ?
                                <i className="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}></i>
                            : (this.state.showAdvancedView) ?
                                <i className="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}></i>
                            : ""}
                        <span>--------------------</span>
                    </div>
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="groupinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="groupinstructions" 
                                    name="groupinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Layout</b></label><br></br>
                                
                                    <input 
                                        type="radio" 
                                        className="mx-auto my-auto"
                                        id="grouplayoutblock" 
                                        value="grouplayoutblock"
                                        checked={this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupBlock"]} 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupBlock"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupTable"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonLayoutRow"] = false; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label className="mx-auto my-auto" for="grouplayoutblock">Block</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="grouplayouttable" 
                                    value="grouplayouttable"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupTable"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupTable"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonLayoutRow"] = false; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupBlock"] = false; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="grouplayouttable">Table</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="grouplayoutrow" 
                                    value="grouplayoutrow"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonLayoutRow"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonLayoutRow"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupBlock"] = false; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupTable"] = false; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="grouplayoutrow">Row</label>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label for="groupsubfields"><b>Sub Fields</b></label><br></br>
                                <button 
                                    onClick={(event) => {
                                                        this.setState({showSubField: true})
                                                    }
                                            }
                                >   Add Field
                                </button>
                                {(this.state.showSubField) ? <Index /> : ""}
                            </div> */}
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="groupconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="groupconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="groupconditionallogic" 
                                        name="groupconditionallogic" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupConditionalLogic"] = event.target.checked;  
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
                                            id="groupwrapperattributeswidth" 
                                            name="groupwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesId"]}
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
                                            id="groupwrapperattributesclass" 
                                            name="groupwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesClass"] = event.target.value;
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesId"]}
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
                                            id="groupwrapperattributesid" 
                                            name="groupwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesId"]}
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
                                                    (this.state.showGroupComponentFields) ? 
                                                        this.setState({showGroupComponentFields: false}) : 
                                                        this.setState({showGroupComponentFields: true}); 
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