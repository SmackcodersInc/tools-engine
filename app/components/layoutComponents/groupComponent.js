import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Index from '../index.js'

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
        }
    }

    render() {
        return(
            <div className="border rounded mx-auto my-auto" id="text">
                <div className="float-left">
                    <label className="px-2 py-2 mx-1 my-1" for="group"><i className="fa fa-users float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> <b>Group</b></label><br></br>
                </div>
                <div className="float-right d-flex flex-row-reverse">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle float-right fa-lg px-2 py-2 mx-1 my-1"   
                        aria-hidden="true" 
                        onClick={(event) => {
                                                this.context.displayComponents.splice(this.props.groupIndex, 1); 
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
                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1" 
                        onClick={(event) => {
                                                this.context.displayComponents.splice(this.props.groupIndex, 0, {"field_name": "group"}); 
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
                <div className="container mt-3 pt-3">
                    <div className="row justify-content-md-center">
                        {(this.state.showSmartView) ?
                        <div className="col-md-12 text-center bg-light">
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="grouplabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="grouplabel" 
                                    name="grouplabel"
                                    placeholder="Field Label"
                                    value={this.context.displayComponents[this.props.groupIndex]["groupLabel"]} 
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupIndex]["groupLabel"] = event.target.value; 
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
                                    value={this.context.displayComponents[this.props.groupIndex]["groupName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.groupIndex]["groupName"]);
                                        if(this.context.displayComponents[this.props.groupIndex]["groupName"] === "" || this.context.displayComponents[this.props.groupIndex]["groupName"] === undefined) {
                                            this.context.displayComponents[this.props.groupIndex]["groupName"] = this.context.displayComponents[this.props.groupIndex]["groupLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupIndex]["groupName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="grouprequired">Required</label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="grouprequired" 
                                    name="grouprequired"
                                    value={this.context.displayComponents[this.props.groupIndex]["groupRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupIndex]["groupRequired"] = event.target.checked;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="groupinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="groupinstructions" 
                                    name="groupinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupIndex]["groupInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupIndex]["groupInstructions"] = event.target.value; 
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
                                    
                            </> 
                            </div>: "" }
                            {(this.state.showAdvancedView) ? 
                            <div className="col-md-12 text-center bg-light">
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Layout</b></label><br></br>
                                
                                    <input 
                                        type="radio" 
                                        className="mt-1"
                                        id="grouplayoutblock" 
                                        value="grouplayoutblock"
                                        checked={this.context.displayComponents[this.props.groupIndex]["radiobuttonGroupBlock"]} 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.groupIndex]["radiobuttonGroupBlock"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupIndex]["radiobuttonGroupTable"] = false; 
                                                                this.context.displayComponents[this.props.groupIndex]["radiobuttonLayoutRow"] = false; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label for="grouplayoutblock">Block</label>
                                
                                <input 
                                    type="radio" 
                                    className="mt-1"
                                    id="grouplayouttable" 
                                    value="grouplayouttable"
                                    checked={this.context.displayComponents[this.props.groupIndex]["radiobuttonGroupTable"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.groupIndex]["radiobuttonGroupTable"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupIndex]["radiobuttonLayoutRow"] = false; 
                                                            this.context.displayComponents[this.props.groupIndex]["radiobuttonGroupBlock"] = false; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label for="grouplayouttable">Table</label>
                            
                                <input 
                                    type="radio" 
                                    className="mt-1"
                                    id="grouplayoutrow" 
                                    value="grouplayoutrow"
                                    checked={this.context.displayComponents[this.props.groupIndex]["radiobuttonLayoutRow"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.groupIndex]["radiobuttonLayoutRow"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupIndex]["radiobuttonGroupBlock"] = false; 
                                                            this.context.displayComponents[this.props.groupIndex]["radiobuttonGroupTable"] = false; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label for="grouplayoutrow">Row</label>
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
                                        value={this.context.displayComponents[this.props.groupIndex]["groupConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.groupIndex]["groupConditionalLogic"] = event.target.checked;  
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
                                            value={this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesId"]}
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
                                            value={this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesClass"] = event.target.value;
                                                                this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesId"]}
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
                                            value={this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.groupIndex]["groupWrapperAttributesId"]}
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
                            <button 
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
                            </button>
                            </>
                            </div> : "" } 
                        </div>
                    </div>
                </div>
        );
    }
}