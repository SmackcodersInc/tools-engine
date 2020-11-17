import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class LinkComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showLinkComponentFields: false,
            showCloseField: false,
            conditionalLogic: "no",
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="link">Link</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.linkIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showLinkComponentFields) ? this.setState({showLinkComponentFields: false}) : this.setState({showLinkComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.linkIndex, 0, {"field_name": "link"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" className="form-control" id="link" name="link" style={{display: (this.state.showLinkComponentFields) ? "none" : "block"}} />
                {(this.state.showLinkComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="linklabel"><b>Field Label</b></label>
                                <input className="form-control" type="text" id="linklabel" name="linklabel" onChange={(event) => {this.context.displayComponents[this.props.linkIndex]["linklabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div className="form-group">
                                <label for="linkname"><b>Field Name</b></label>
                                <input className="form-control" type="text" id="linkname" name="linkname" onChange={(event) => {this.context.displayComponents[this.props.linkIndex]["linkname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div class="form-group">
                                <label for="linkinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" id="linkinstructions" name="linkinstructions" rows="4" cols="25" onClick={(event)=>{ this.context.displayComponents[this.props.linkIndex]["linkInstructions"] = event.target.value; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="linkrequired" className="mr-2"><b>Required</b></label>
                                <input className="form-control" type="checkbox" id="linkrequired" name="linkrequired" onClick={(event)=>{ this.context.displayComponents[this.props.linkIndex]["linkRequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Return Value</b></label><br></br>
                                <>
                                    <input 
                                        type="radio" 
                                        id="linkarray"  
                                        value="linkarray" 
                                        checked={(this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] == 1) ? true : false} 
                                        onClick={(event) => {
                                                                if(event.target.checked){ 
                                                                    this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] = 1; 
                                                                    this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"] = 0; 
                                                                    this.context.setLinkArrayLinkArray(this.context.displayComponents[this.props.linkIndex]["linkLinkArray"]); 
                                                                    this.context.setLinkUrlLinkArray(this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"]); 
                                                                    this.context.displayComponents[this.props.linkIndex]["linkReturnValue"] = [ {"linkarray": this.context.displayComponents[this.props.linkIndex]["linkLinkArray"]}, {"linkurl": this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"]} ]; 
                                                                    this.context.setReturnValueLinkArray(this.context.displayComponents[this.props.linkIndex]["linkReturnValue"]);
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label for="linkarray">Link Array</label>
                                </>
                                <>
                                    <input 
                                        type="radio" 
                                        id="linkurl"  
                                        value="linkurl" 
                                        checked={(this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"] == 1) ? true : false} 
                                        onClick={(event) => {
                                                                if(event.target.checked){ 
                                                                    this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"] = 1; 
                                                                    this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] = 0; 
                                                                    this.context.setLinkUrlLinkArray(this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"]); 
                                                                    this.context.setLinkArrayLinkArray(this.context.displayComponents[this.props.linkIndex]["linkLinkArray"]); 
                                                                    this.context.displayComponents[this.props.linkIndex]["linkReturnValue"] = [ {"linkarray": this.context.displayComponents[this.props.linkIndex]["linkLinkArray"]}, {"linkurl": this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"]} ]; 
                                                                    this.context.setReturnValueLinkArray(this.context.returnValueLinkArray); 
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label for="linkurl">Link URL</label>
                                </>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Conditional Logic</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({conditionalLogic: "yes"}); 
                                                                this.context.displayComponents[this.props.linkIndex]["linkConditionalLogic"] = 1; 
                                                                this.context.setConditionalLogicLinkArray(this.context.displayComponents[this.props.linkIndex]["linkConditionalLogic"]); 
                                                            } else {
                                                                this.setState({conditionalLogic: "no"}); 
                                                                this.context.displayComponents[this.props.linkIndex]["linkConditionalLogic"] = 0; 
                                                                this.context.setConditionalLogicLinkArray(this.context.displayComponents[this.props.linkIndex]["linkConditionalLogic"]); 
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
                                                                    if(this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"] == "") { 
                                                                        console.log("width"); 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                    } 
                                                                    var width = {"width" : event.target.value}; 
                                                                    this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"][0] = width; 
                                                                    this.context.setWrapperAttributesLinkArray(this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"]); 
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
                                                                if(this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"] == "") { 
                                                                    console.log("class"); 
                                                                    this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var classWrapper = {"class" : event.target.value}; 
                                                                this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"][1] = classWrapper; 
                                                                this.context.setWrapperAttributesLinkArray(this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"]); 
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
                                                                if(this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"] == "") { 
                                                                    console.log("id"); this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var id = {"id" : event.target.value}; this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"][2] = id; 
                                                                this.context.setWrapperAttributesLinkArray(this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"]); 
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
                <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showLinkComponentFields) ? this.setState({showLinkComponentFields: false}) : this.setState({showLinkComponentFields: true}); }} >Close Field</button>
                : "" }
            </div> 
        );
    }
}