import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class TrueFalseComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTrueFalseComponentFields: false,
            showCloseField: false,
            conditionalLogic: "no",
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="truefalse">True False</label><br></br>
                <i class="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) =>  {
                                            this.context.displayComponents.splice(this.props.trueFalseIndex, 1); 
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
                                            (this.state.showTrueFalseComponentFields) ? 
                                                this.setState({showTrueFalseComponentFields: false}) : 
                                                this.setState({showTrueFalseComponentFields: true})
                                        }
                            } 
                />
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {   
                                                this.context.displayComponents.splice(this.props.trueFalseIndex, 0, {"field_name": "truefalse"}); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                />
                <input type="text" 
                        className="form-control" 
                        id="truefalse" 
                        name="truefalse" 
                        style={{display: (this.state.showTrueFalseComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showTrueFalseComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="truefalselabel"><b>Field Label</b></label>
                                <input className="form-control" 
                                        type="text" 
                                        id="truefalselabel" 
                                        name="truefalselabel"
                                        value={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.trueFalseIndex]["trueFalseLabel"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group">
                                <label for="truefalsename"><b>Field Name</b></label>
                                <input className="form-control" 
                                        type="text" 
                                        id="truefalsename" 
                                        name="truefalsename"
                                        value={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseName"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.trueFalseIndex]["trueFalseName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div class="form-group">
                                <label for="truefalseinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" 
                                            id="truefalseinstructions" 
                                            name="truefalsetinstructions" 
                                            rows="4" 
                                            cols="25" 
                                            value={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseInstructions"] }
                                            onChange={(event)=>  { 
                                                                    this.context.displayComponents[this.props.trueFalseIndex]["trueFalseInstructions"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                    } 
                                />
                                <br></br>
                            </div>
                            <div className="form-group">
                                <label for="truefalserequired"><b>Required</b></label>
                                <input className="form-control" 
                                        type="checkbox" 
                                        id="truefalserequired" 
                                        name="truefalserequired" 
                                        checked={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.trueFalseIndex]["trueFalseRequired"] = event.target.checked; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                />
                                <br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Message</b></label>
                                <input className="form-control" 
                                        type="text" 
                                        id="textdefaultvalue"
                                        value={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseMessage"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.trueFalseIndex]["trueFalseMessage"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    
                                                                }
                                                }
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Default</b></label>
                                <input 
                                    type="checkbox" 
                                    id="default" 
                                    name="default" 
                                    value="default" 
                                    checked = { this.context.displayComponents[this.props.trueFalseIndex]["trueFalseDefault"] }
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.trueFalseIndex]["trueFalseDefault"] = event.target.checked;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents);
                                                        
                                                    } 
                                            }
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Stylised UI</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        checked = { this.context.displayComponents[this.props.trueFalseIndex]["trueFalseStylisedUi"] }
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseStylisedUi"] = event.target.checked;
                                                            console.log("Display Components", this.context.displayComponents); 
                                                            if(event.target.checked){
                                                                this.setState({stylisedUI: "yes"}); 
                                                                
                                                            } else { 
                                                                this.setState({stylisedUI: "no"}); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.stylisedUI == "yes") ? "left" : "right"}}>{this.state.stylisedUI}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Conditional Logic</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        checked = { this.context.displayComponents[this.props.trueFalseIndex]["trueFalseConditionalLogic"] }
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseConditionalLogic"] = event.target.checked;
                                                            console.log("Display Components", this.context.displayComponents);  
                                                            if(event.target.checked){
                                                                this.setState({conditionalLogic: "yes"});                                                                
                                                            } else {
                                                                this.setState({conditionalLogic: "no"}); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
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
                                                id="truefalsewrapperattributeswidth" 
                                                name="truefalsewrapperattributeswidth" 
                                                value = { this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"] }
                                                onChange={(event)=> { 
                                                                        this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                        }
                                            />
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="truefalsewrapperattributesclass" 
                                                name="truefalsewrapperattributesclass"
                                                value = { this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"] } 
                                                onChange={(event)=> {   
                                                                        this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"] = event.target.value; 
                                                                        this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                        }
                                            />
                                            <br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                            <input 
                                                className="form-control" 
                                                type="text" id="truefalsewrapperattributesid" 
                                                name="truefalsewrapperattributesid" 
                                                value={ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"] }
                                                onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                        }
                                            />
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
                            onClick={(event)=>  { 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showTrueFalseComponentFields) ? 
                                                        this.setState({showTrueFalseComponentFields: false}) : 
                                                        this.setState({showTrueFalseComponentFields: true}); 
                                                }
                                    } 
                    >   Close Field
                    </button>
                : "" }
            </div> 
        );
    }
}