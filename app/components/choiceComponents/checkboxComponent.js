import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class CheckboxComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showCheckboxComponentFields: false,
            allowCustom: "no",
            toggle: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="checkbox">Checkbox</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.checkboxIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showCheckboxComponentFields) ? this.setState({showCheckboxComponentFields: false}) : this.setState({showCheckboxComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.checkboxIndex, 0, {"field_name": "checkbox"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" className="form-control" id="checkbox" name="checkbox" style={{display: (this.state.showCheckboxComponentFields) ? "none" : "block"}} />
                {(this.state.showCheckboxComponentFields) ?
                 <div className="container">
                        <div className="row justify-content-md-center">
                            <div className="col-md-12 text-center">
                                <div className="form-group">
                                    <label for="checkboxlabel"><b>Field Label</b></label>
                                    <input className="form-control" type="text" id="checkboxlabel" name="checkboxlabel" onChange={(event) => {this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="checkboxname"><b>Field Name</b></label>
                                    <input className="form-control" type="text" id="checkboxname" name="checkboxname" onChange={(event) => {this.context.displayComponents[this.props.checkboxIndex]["checkboxname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                                </div>
                                <div class="form-group">
                                    <label for="checkboxinstructions" className="mr-2"><b>Instructions</b></label>
                                    <textarea className="form-control text-center" id="checkboxinstructions" name="checkboxinstructions" rows="4" cols="25" onClick={(event)=>{ this.context.displayComponents[this.props.checkboxIndex]["checkboxinstructions"] = event.target.value; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                                </div>
                                <div class="form-group">
                                    <label for="checkboxrequired"><b>Required</b></label>
                                    <input className="form-control" type="checkbox" id="checkboxrequired" name="checkboxrequired" onClick={(event)=>{ this.context.displayComponents[this.props.checkboxIndex]["checkboxrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                                </div> 
                                <div className="form-group">
                                    <label><b>Choices</b></label>
                                    <textarea class="form-control rounded-0" id="checkoxTextarea2" rows="3" onChange={(event)=>{this.context.displayComponents[this.props.checkboxIndex]["checkboxchoices"] = event.target.value; console.log("Display Components", this.context.displayComponents);}}></textarea>
                                </div>
                                <div className="form-group">
                                    <label><b>Allow 'custom' values to be added</b></label>
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({allowCustom: "yes"}); this.context.displayComponents[this.props.checkboxIndex]["checkboxallowcustom"] = 1; } else {this.setState({allowCustom: "no"}); this.context.displayComponents[this.props.checkboxIndex]["checkboxallowcustom"] = 0;  } }}/>
                                        <span className="slider" style={{textAlign: (this.state.allowCustom == "yes") ? "left" : "right"}}>{this.state.allowCustom} </span>                                    
                                    </label>  
                                </div>
                                <div className="form-group">
                                    <label><b>Default Value</b></label>
                                    <textarea class="form-control rounded-0" id="checkboxTextarea3" rows="3" onChange={(event) => {this.context.displayComponents[this.props.checkboxIndex]["checkboxdefaultvalue"] = event.target.value; }}></textarea>
                                </div>
                                <div className="form-group">
                                    <label><b>Layout</b></label><br></br>
                                    <>
                                        <input type="radio" id="verticalcheckbox" value="verticalcheckbox" onClick={(event)=>{if(event.target.checked){ this.context.displayComponents[this.props.checkboxIndex]["checkboxvertical"] = 1; this.context.displayComponents[this.props.checkboxIndex]["checkboxhorizontal"] = 0;  } }}/>
                                        <label for="verticalcheckbox">Vertical</label>
                                    </>
                                    <>
                                        <input type="radio" id="horizontalcheckbox" value="horizontalcheckbox" onClick={(event)=>{if(event.target.checked){ this.context.displayComponents[this.props.checkboxIndex]["checkboxhorizontal"] = 1; this.context.displayComponents[this.props.checkboxIndex]["checkboxvertical"] = 0;  } }}/>
                                        <label for="horizontalcheckbox">Horizontal</label>
                                    </>
                                </div>
                                <div className="form-group">
                                    <label><b>Toggle</b></label>
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({toggle: "yes"}); this.context.displayComponents[this.props.checkboxIndex]["checkboxtoggle"] = 1; } else {this.setState({toggle: "no"}); this.context.displayComponents[this.props.checkboxIndex]["checkboxtoggle"] = 0; } }}/>
                                        <span className="slider" style={{textAlign: (this.state.toggle == "yes") ? "left" : "right"}}>{this.state.toggle}</span>     
                                    </label>
                                </div>
                                <div className="form-group">
                                    <label><b>Return Value</b></label><br></br>
                                    <>
                                        <input type="radio" id="valuecheckbox" value="valuecheckbox" onClick={(event) => { if(event.target.checked) { this.context.displayComponents[this.props.checkboxIndex]["checkboxvalue"] = 1; this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"] = 0; this.context.displayComponents[this.props.checkboxIndex]["checkboxboth"] = 0;  this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"] = [{"value" : this.context.displayComponents[this.props.checkboxIndex]["checkboxvalue"]}, {"label": this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"]}, {"bothArray": this.context.displayComponents[this.props.checkboxIndex]["checkboxboth"]} ]; this.context.setReturnValueCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"]); } }}/>
                                        <label for="valuecheckbox">Value</label>
                                    </>
                                    <>
                                        <input type="radio" id="labelcheckbox" value="valuecheckbox" onClick={(event) => { if(event.target.checked) { this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"] = 1; this.context.displayComponents[this.props.checkboxIndex]["checkboxboth"] = 0; this.context.displayComponents[this.props.checkboxIndex]["checkboxvalue"] = 0; this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"] = [{"value" : this.context.displayComponents[this.props.checkboxIndex]["checkboxvalue"]}, {"label": this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"]}, {"bothArray": this.context.displayComponents[this.props.checkboxIndex]["checkboxboth"]} ]; this.context.setReturnValueCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"]); } }}/>
                                        <label for="labelcheckbox">Label</label>
                                    </>
                                    <>
                                        <input type="radio" id="botharraycheckbox" value="valuecheckbox" onClick={(event) => { if(event.target.checked) { this.context.displayComponents[this.props.checkboxIndex]["checkboxboth"] = 1; this.context.displayComponents[this.props.checkboxIndex]["checkboxvalue"] = 0; this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"] = 0; this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"] = [{"value" : this.context.displayComponents[this.props.checkboxIndex]["checkboxvalue"]}, {"label": this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"]}, {"bothArray": this.context.displayComponents[this.props.checkboxIndex]["checkboxboth"]} ]; this.context.setReturnValueCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"]); } }} />
                                        <label for="botharraycheckbox">Both (Array)</label>
                                    </>
                                </div>
                                <div className="form-group">
                                    <label><b>Conditional Logic</b></label>
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.displayComponents[this.props.checkboxIndex]["checkboxconditionallogic"] = 1; this.context.setConditionalLogicCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxconditionallogic"]);} else {this.setState({conditionalLogic: "no"}); this.context.displayComponents[this.props.checkboxIndex]["checkboxconditionallogic"] = 0; this.context.setConditionalLogicCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxconditionallogic"]); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>  
                                    </label>
                                </div>
                                <div className="form-group">   
                                <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                            <input className="form-control" type="number" onBlur={(event)=>{if(this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributeswidth"] == "") { console.log("width"); this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributes"][0] = width; this.context.setWrapperAttributesCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributes"]); }}></input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributesclass"] == "") { console.log("class"); this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributes"][1] = classWrapper; this.context.setWrapperAttributesCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributes"]); }}></input>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributesid"] == "") { console.log("id"); this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributes"][2] = id; this.context.setWrapperAttributesCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxwrapperattributes"]); }}></input>
                                    </div>
                                </div>
                            </div>
                            </div>
                        </div>
                </div>
               
                : "" }
                 {(this.state.showCloseField) ?
                <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showCheckboxComponentFields) ? this.setState({showCheckboxComponentFields: false}) : this.setState({showCheckboxComponentFields: true}); }} >Close Field</button>
                : "" }
            </div> 
            
        );
    }
}