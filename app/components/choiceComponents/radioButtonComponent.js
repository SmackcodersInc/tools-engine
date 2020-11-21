import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class RadioButtonComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRadioButtonComponentFields: false,
            allowNullRadioButton: "no",
            conditionalLogic: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="radiobutton">Radio Button</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.radioButtonIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showRadioButtonComponentFields) ? this.setState({showRadioButtonComponentFields: false}) : this.setState({showRadioButtonComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.radioButtonIndex, 0, {"field_name": "radiobutton"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" className="form-control" id="radiobutton" name="radiobutton" style={{display: (this.state.showRadioButtonComponentFields) ? "none" : "block"}} />
                {(this.state.showRadioButtonComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="radiobuttonlabel"><b>Field Label</b></label>
                                <input className="form-control" type="text" id="radiobuttonlabel" name="radiobuttonlabel" onChange={(event) => {this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div className="form-group">
                                <label for="radiobuttonname"><b>Field Name</b></label>
                                <input className="form-control" type="text" id="radiobuttonname" name="radiobuttonname" onChange={(event) => {this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div class="form-group">
                                <label for="radiobuttoninstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" id="radiobuttoninstructions" name="radiobuttoninstructions" rows="4" cols="25" onClick={(event)=>{ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttoninstructions"] = event.target.value; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="radiobuttonrequired"><b>Required</b></label>
                                <input className="form-control" type="checkbox" id="radiobuttonrequired" name="radiobuttonrequired" onClick={(event)=>{ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Choices</b></label>
                                <textarea class="form-control rounded-0" id="radiobuttonchoices" rows="3" onChange={(event)=>{this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonchoices"] = event.target.value; console.log("Display Components", this.context.displayComponents);}}></textarea>
                            </div>
                            <div className="form-group">
                                <label><b>Allow Null?</b></label>
                                <label className="switch">
                                    <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({allowNullRadioButton: "yes"}); this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonallownull"] = 1; this.context.setAllowNullRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonallownull"]); } else {this.setState({allowNullRadioButton: "no"}); this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonallownull"] = 0; this.context.setAllowNullRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonallownull"]); } }}/>
                                    <span className="slider" style={{textAlign: (this.state.allowNullRadioButton == "yes") ? "left" : "right"}}>{this.state.allowNullRadioButton}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Other</b></label>
                                <label className="switch">
                                    <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({other: "yes"}); this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonother"] = 1; this.context.setOtherRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonother"]); } else {this.setState({other: "no"}); this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonother"] = 0; this.context.setOtherRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonother"]); } }}/>
                                    <span className="slider" style={{textAlign: (this.state.other == "yes") ? "left" : "right"}}>{this.state.other} </span>                                    
                                </label>  
                                <label> Add 'other' choice to allow for custom values </label> 
                            </div>
                            <div className="form-group">
                                <label><b>Default Value</b></label>
                                <input className="form-control" type="text" id="radiobuttondefaultvalue" onChange={(event) => {this.context.displayComponents[this.props.radioButtonIndex]["radiobuttondefault"] = event.target.value; this.context.setDefaultValueRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttondefault"])}}></input>
                            </div>
                            <div className="form-group">
                                <label><b>Layout</b></label><br></br>
                                <>
                                    <input type="radio" id="verticalradiobutton" value="vericalradiobutton" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"] } 
                                        onClick={(event)=>  {
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; 
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label for="verticalradiobutton">Vertical</label>
                                </>
                                <>
                                    <input type="radio" id="horizontalradiobutton" value="horizontalradiobutton" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"] } 
                                        onClick={(event)=>  { 
                                                                if(event.target.checked){ 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"] = false; 
                                                                    // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; this.context.setLayoutRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"]); 
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label for="horizontalradiobutton">Horizontal</label>
                                </>
                            </div>
                            <div className="form-group">
                                <label><b>Return Value</b></label><br></br>
                                <>
                                    <input type="radio" id="valuereturnvalue"  value="valuereturnvalue" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvalue"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked){
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvalue"] = 1; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlabel"] = 0; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonboth"] = 0;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonreturnvalue"] = [{"value" : this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvalue"]}, {"label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlabel"]}, {"bothArray": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonboth"]} ]; 
                                                                } 
                                                            }
                                                }
                                    />
                                    <label for="valuereturnvalue">Value</label>
                                </>
                                <>
                                    <input type="radio" id="labelreturnvalue"  value="labelreturnvalue" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlabel"] == 1 } 
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlabel"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonboth"] = false; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvalue"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonreturnvalue"] = [{"value" : this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvalue"]}, {"label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlabel"]}, {"bothArray": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonboth"]} ]; 
                                                                }                                                             
                                                            }
                                                } 
                                    />
                                    <label for="labelreturnvalue">Label</label>
                                </>
                                <>
                                    <input type="radio" id="botharrayreturnvalue" value="botharrayreturnvalue" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonboth"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonboth"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvalue"] = false; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlabel"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label for="botharrayreturnvalue">Both (Array)</label>
                                </>
                            </div>
                            <div className="form-group">
                                <label><b>Conditional Logic</b></label>
                                <label className="switch">
                                    <input type="checkbox"
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonconditionallogic"] }
                                        onClick={(event)=>  {
                                                                if(event.target.checked){
                                                                    this.setState({conditionalLogic: "yes"}); 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonconditionallogic"] = event.target.checked;  
                                                                } else { 
                                                                    this.setState({conditionalLogic: "no"}); 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonconditionallogic"] = false;  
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
                                            <input className="form-control" type="number" id="radiobuttonwrapperattributeswidth" name="radiobuttonwrapperattributeswidth" onChange={(event)=>{ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonwrapperattributeswidth"] =event.target.value; console.log("Display Components", this.context.displayComponents);}}></input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                            <input className="form-control" type="text" id="radiobuttonwrapperattributesclass" name="radiobuttonwrapperattributesclass" onChange={(event)=>{ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonwrapperattributesclass"] = event.target.value; console.log("Display Components", this.context.displayComponents);}}></input><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                            <input className="form-control" type="text" id="radiobuttonwrapperattributesid" name="radiobuttonwrapperattributesid" onChange={(event)=>{ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonwrapperattributesid"] =event.target.value; console.log("Display Components", this.context.displayComponents);}}></input>
                                    </div>
                                </div>
                            </div>          
                        </div>
                    </div>
                </div>
                : "" }
                {(this.state.showCloseField) ?
                <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showRadioButtonComponentFields) ? this.setState({showRadioButtonComponentFields: false}) : this.setState({showRadioButtonComponentFields: true}); }} >Close Field</button>
                : "" }
            </div> 
        );
    }
}																																																																																																																																																																																																																																																																							