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
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="group">Group</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.groupIndex, 1); 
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
                                        (this.state.showGroupComponentFields) ? 
                                            this.setState({showGroupComponentFields: false}) : 
                                            this.setState({showGroupComponentFields: true})
                                    }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.groupIndex, 0, {"field_name": "group"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="group" 
                    name="group" 
                    style={{display: (this.state.showGroupComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showGroupComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="grouplabel">Field Label</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="grouplabel" 
                                    name="grouplabel"
                                    value={this.context.displayComponents[this.props.groupIndex]["groupLabel"]} 
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupIndex]["groupLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="groupname">Field Name</label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="groupname" 
                                    name="groupname" 
                                    value={this.context.displayComponents[this.props.groupIndex]["groupName"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupIndex]["groupName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="grouprequired">Required</label>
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
                            <div className="form-group">
                                <label for="groupinstructions" className="mr-2"><b>Instructions</b></label>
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
                            <div className="form-group"> 
                                <label><b>Layout</b></label><br></br>
                                
                                    <input 
                                        type="radio" 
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
                            <div className="form-group">
                                <label for="groupsubfields"><b>Sub Fields</b></label><br></br>
                                <button 
                                    onClick={(event) => {
                                                        this.setState({showSubField: true})
                                                    }
                                            }
                                >   Add Field
                                </button>
                                {(this.state.showSubField) ? <Index /> : ""}
                            </div>
                            <div className="form-group">
                                <label for="groupconditional"><b>Conditional Logic</b></label><br></br>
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
                            <div className="form-group">   
                                <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                            (this.state.showGroupComponentFields) ? 
                                                this.setState({showGroupComponentFields: false}) : 
                                                this.setState({showGroupComponentFields: true}); 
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