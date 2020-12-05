import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';

export default class SelectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showSelectComponentFields: false,
            allowNull: "no",
            selectMultipleValues: "no",
            conditionalLogic: "no",
            stylisedUI: "no",
            showCloseField: false
        }
        this.optionsReturnFormat = [
            {
                options: [
                    { label: "Value", value: "Value" },
                    { label: "Label", value: "Label"},
                    { label: "Both (Array)", value: "Both (Array)" }
                ]
            }
        ];
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="select">Select</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.selectIndex, 1); 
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
                                            (this.state.showSelectComponentFields) ? 
                                                this.setState({showSelectComponentFields: false}) : 
                                                this.setState({showSelectComponentFields: true})
                                        }
                            } 
                />
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.selectIndex, 0, {"field_name": "select"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                />
                <input type="text" 
                        className="form-control" 
                        id="select" 
                        name="select" 
                        style={{display: (this.state.showSelectComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showSelectComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="selectlabel"><b>Field Label</b></label>
                                <input className="form-control" 
                                        type="text" 
                                        id="selectlabel" 
                                        name="selectlabel"
                                        value={ this.context.displayComponents[this.props.selectIndex]["selectLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.selectIndex]["selectLabel"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group">
                                <label for="selectname"><b>Field Name</b></label>
                                <input className="form-control" 
                                        type="text" 
                                        id="selectname" 
                                        name="selectname"
                                        value={ this.context.displayComponents[this.props.selectIndex]["selectName"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.selectIndex]["selectName"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);  
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div class="form-group">
                                <label for="selectinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" 
                                            id="selectInstructions" 
                                            name="selectInstructions" 
                                            rows="4" 
                                            cols="25"
                                            value={ this.context.displayComponents[this.props.selectIndex]["selectInstructions"] } 
                                            onChange={(event)=>  { 
                                                                    this.context.displayComponents[this.props.selectIndex]["selectInstructions"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                    } 
                                />
                                <br></br>
                            </div>
                            <div className="form-group">
                                <label for="selectrequired"><b>Required</b></label>
                                <input className="form-control" 
                                        type="checkbox" 
                                        id="selectrequired" 
                                        name="selectrequired" 
                                        checked={ this.context.displayComponents[this.props.selectIndex]["selectRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.selectIndex]["selectRequired"] = event.target.checked;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                />
                                <br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Choices</b></label>
                                <textarea className="form-control rounded-0" 
                                            type="text"
                                            id="selectTextarea2" 
                                            rows="3"
                                            value={ this.context.displayComponents[this.props.selectIndex]["selectChoices"] } 
                                            onChange={(event)=> {   
                                                                    this.context.displayComponents[this.props.selectIndex]["selectChoices"] = event.target.value
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Default Value</b></label>
                                <textarea class="form-control rounded-0" 
                                            id="selectTextarea3" 
                                            rows="3"
                                            value={ this.context.displayComponents[this.props.selectIndex]["selectDefaultValue"] }  
                                            onChange={(event)=> {
                                                                    this.context.displayComponents[this.props.selectIndex]["selectDefaultValue"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents);                                                                    
                                                                }
                                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Allow Null?</b></label>
                                <label className="switch">
                                    <input type="checkbox"
                                        checked={ this.context.displayComponents[this.props.selectIndex]["selectAllowNull"] } 
                                        onClick={(event)=>  {
                                                                this.context.displayComponents[this.props.selectIndex]["selectAllowNull"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                                if(event.target.checked){
                                                                    this.setState({allowNull: "yes"});                                                                    
                                                                } 
                                                                else {
                                                                    this.setState({allowNull: "no"}); 
                                                                }  
                                                            }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.allowNull == "yes") ? "left" : "right"}}>{this.state.allowNull}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Select multiple values?</b></label>
                                <label className="switch">
                                    <input type="checkbox"
                                        checked={this.context.displayComponents[this.props.selectIndex]["selectMultipleValues"]} 
                                        onClick={(event)=>  {
                                                                this.context.displayComponents[this.props.selectIndex]["selectMultipleValues"] = event.target.checked;  
                                                                console.log("Display Components", this.context.displayComponents);
                                                                if(event.target.checked){
                                                                    this.setState({selectMultipleValues: "yes"});                                                                     
                                                                } 
                                                                else {
                                                                    this.setState({selectMultipleValues: "no"}); 
                                                                }  
                                                            }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "yes") ? "left" : "right"}}>{this.state.selectMultipleValues}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Stylised UI</b></label>
                                <label className="switch">
                                    <input type="checkbox"
                                            checked={ this.context.displayComponents[this.props.selectIndex]["selectStylisedUI"] } 
                                            onClick={(event)=>  {
                                                                    this.context.displayComponents[this.props.selectIndex]["selectStylisedUI"] = event.target.checked;
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                    if(event.target.checked) {
                                                                        this.setState({stylisedUI: "yes"});                                                                         
                                                                    } 
                                                                    else {
                                                                        this.setState({stylisedUI: "no"}); 
                                                                    } 
                                                                 }
                                                    }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.stylisedUI == "yes") ? "left" : "right"}}>{this.state.stylisedUI}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Return Format</b></label>
                                <Select value={this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"]} 
                                        options={this.optionsReturnFormat} 
                                        onChange={  (value) => {
                                                                    this.context.displayComponents[this.props.selectIndex]["selectReturnFormat"] = value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                }
                                                }
                                />                  
                            </div>
                            <div className="form-group">
                                <label><b>Conditional Logic</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox"
                                        checked={ this.context.displayComponents[this.props.selectIndex]["selectConditionalLogic"] } 
                                        onClick={(event) => {
                                                                this.context.displayComponents[this.props.selectIndex]["selectConditionalLogic"] = event.target.checked;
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
                                                id="selectwrapperattributeswidth" 
                                                name="selectwrapperattributeswidth" 
                                                value={ this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"] }
                                                onChange={(event)=> { 
                                                                        this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"]}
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
                                                id="selectwrapperattributesclass" 
                                                name="selectwrapperattributesclass"
                                                value={ this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"] }
                                                onChange={(event)=> {   
                                                                        this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"] = event.target.value; 
                                                                        this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"]}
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
                                                type="text" id="selectwrapperattributesid" 
                                                name="selectwrapperattributesid"
                                                value={ this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"] } 
                                                onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.selectIndex]["selectWrapperAttributesId"]}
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
                                                    (this.state.showSelectComponentFields) ? 
                                                        this.setState({showSelectComponentFields: false}) : 
                                                        this.setState({showSelectComponentFields: true}); 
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