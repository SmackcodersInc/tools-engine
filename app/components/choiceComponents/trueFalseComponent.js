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
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.trueFalseIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showTrueFalseComponentFields) ? this.setState({showTrueFalseComponentFields: false}) : this.setState({showTrueFalseComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.trueFalseIndex, 0, {"field_name": "truefalse"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" className="form-control" id="truefalse" name="truefalse" style={{display: (this.state.showTrueFalseComponentFields) ? "none" : "block"}} />
                {(this.state.showTrueFalseComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="truefalselabel"><b>Field Label</b></label>
                                <input className="form-control" type="text" id="truefalselabel" name="truefalselabel" onChange={(event) => {this.context.displayComponents[this.props.trueFalseIndex]["trueFalseLabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div className="form-group">
                                <label for="truefalsename"><b>Field Name</b></label>
                                <input className="form-control" type="text" id="truefalsename" name="truefalsename" onChange={(event) => {this.context.displayComponents[this.props.trueFalseIndex]["trueFalseName"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div class="form-group">
                                <label for="truefalseinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" id="truefalseinstructions" name="truefalsetinstructions" rows="4" cols="25" onClick={(event)=>{ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseInstructions"] = event.target.value; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="truefalserequired"><b>Required</b></label>
                                <input className="form-control" type="checkbox" id="truefalserequired" name="truefalserequired" onClick={(event)=>{ this.context.displayComponents[this.props.trueFalseIndex]["trueFalseRequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Message</b></label>
                                <input className="form-control" type="text" id="textdefaultvalue" onChange={(event) => {this.context.displayComponents[this.props.trueFalseIndex]["trueFalseMessage"] = event.target.value; this.context.setMessageTrueFalseArray(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseMessage"]); }}></input>
                            </div>
                            <div className="form-group">
                                <label><b>Default</b></label>
                                <input 
                                    type="checkbox" 
                                    id="default" 
                                    name="default" 
                                    value="default" 
                                    onClick={(event)=>{ 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseDefault"] = 1; 
                                                            this.context.setDefaultTrueFalseArray(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseDefault"]); 
                                                        } else{ 
                                                            this.context.displayComponents[this.props.trueFalseIndex]["trueFalseDefault"] = 0; 
                                                            this.context.setDefaultTrueFalseArray(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseDefault"]);
                                                        }
                                                    } 
                                            }
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Stylised UI</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({stylisedUI: "yes"}); 
                                                                this.context.displayComponents[this.props.trueFalseIndex]["trueFalseStylisedUi"] = 1; 
                                                                this.context.setStylisedUiTrueFalseArray(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseStylisedUi"]); 
                                                            } else { 
                                                                this.setState({stylisedUI: "no"}); this.context.displayComponents[this.props.trueFalseIndex]["trueFalseStylisedUi"] = 0; 
                                                                this.context.setStylisedUiTrueFalseArray(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseStylisedUi"]); 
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
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({conditionalLogic: "yes"}); 
                                                                this.context.displayComponents[this.props.trueFalseIndex]["trueFalseConditionalLogic"] = 1; 
                                                                this.context.setConditionalLogicTrueFalseArray(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseConditionalLogic"]); 
                                                            } else {
                                                                this.setState({conditionalLogic: "no"}); 
                                                                this.context.displayComponents[this.props.trueFalseIndex]["trueFalseConditionalLogic"] = 0; 
                                                                this.context.setConditionalLogicTrueFalseArray(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseConditionalLogic"]); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Wrapper Attributes</b></label>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                            <input 
                                                className="form-control" 
                                                type="number" 
                                                onBlur={(event)=>{
                                                                    if(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesWidth"] == "") { 
                                                                        console.log("width"); 
                                                                        this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                    } 
                                                                    var width = {"width" : event.target.value}; 
                                                                    this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"][0] = width; 
                                                                    this.context.setWrapperAttributesTrueFalseArray(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"]); 
                                                                }
                                                        }
                                            ></input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            onBlur={(event)=>{ 
                                                                if(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesClass"] == "") { 
                                                                    console.log("class"); 
                                                                    this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var classWrapper = {"class" : event.target.value}; 
                                                                this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"][1] = classWrapper; 
                                                                this.context.setWrapperAttributesTrueFalseArray(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"]); 
                                                            }
                                                    }>
                                        </input>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            onBlur={(event)=>{ 
                                                                if(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributesId"] == "") { 
                                                                    console.log("id"); this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var id = {"id" : event.target.value}; this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"][2] = id; 
                                                                this.context.setWrapperAttributesTrueFalseArray(this.context.displayComponents[this.props.trueFalseIndex]["trueFalseWrapperAttributes"]); 
                                                            }
                                                    }>
                                        </input>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                : "" }
                {(this.state.showCloseField) ?
                    <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showTrueFalseComponentFields) ? this.setState({showTrueFalseComponentFields: false}) : this.setState({showTrueFalseComponentFields: true}); }} >Close Field</button>
                : "" }
            </div> 
        );
    }
}