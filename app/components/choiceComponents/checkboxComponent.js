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
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.checkboxIndex, 1); 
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
                                            (this.state.showCheckboxComponentFields) ? 
                                                this.setState({showCheckboxComponentFields: false}) : 
                                                this.setState({showCheckboxComponentFields: true})
                                        }
                            } 
                />
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.checkboxIndex, 0, {"field_name": "checkbox"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                />
                <input type="text" 
                        className="form-control" 
                        id="checkbox" 
                        name="checkbox" 
                        style={{display: (this.state.showCheckboxComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showCheckboxComponentFields) ?
                 <div className="container">
                        <div className="row justify-content-md-center">
                            <div className="col-md-12 text-center">
                                <div className="form-group">
                                    <label for="checkboxlabel"><b>Field Label</b></label>
                                    <input className="form-control" 
                                            type="text" 
                                            id="checkboxlabel" 
                                            name="checkboxlabel"
                                            value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"] } 
                                            onChange={(event) =>    {
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents); 
                                                                    }
                                                    }
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group">
                                    <label for="checkboxname"><b>Field Name</b></label>
                                    <input className="form-control" 
                                            type="text" 
                                            id="checkboxname" 
                                            name="checkboxname"
                                            value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxName"] } 
                                            onChange={(event) =>    {
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxName"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents); 
                                                                    }
                                                    }
                                    />
                                    <br></br>
                                </div>
                                <div class="form-group">
                                    <label for="checkboxinstructions" className="mr-2"><b>Instructions</b></label>
                                    <textarea className="form-control text-center" 
                                                id="checkboxinstructions" 
                                                name="checkboxinstructions" 
                                                rows="4" 
                                                cols="25"
                                                value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxInstructions"] } 
                                                onChange={(event)=>  { 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxInstructions"] = event.target.value;
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents); 
                                                                    }
                                                        } 
                                    />
                                    <br></br>
                                </div>
                                <div class="form-group">
                                    <label for="checkboxrequired"><b>Required</b></label>
                                    <input className="form-control" 
                                            type="checkbox" 
                                            id="checkboxrequired" 
                                            name="checkboxrequired" 
                                            checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxRequired"] }
                                            onClick={(event)=>  { 
                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxRequired"] = event.target.checked; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    } 
                                    />
                                    <br></br>
                                </div> 
                                <div className="form-group">
                                    <label><b>Choices</b></label>
                                    <textarea class="form-control rounded-0" 
                                                id="checkoxTextarea2" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxChoices"] } 
                                                onChange={(event)=> {
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxChoices"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                        }
                                    />
                                </div>
                                <div className="form-group">
                                    <label><b>Allow 'custom' values to be added</b></label>
                                    <label className="switch">
                                        <input type="checkbox"
                                                checked= { this.context.displayComponents[this.props.checkboxIndex]["checkboxAllowCustom"] } 
                                                onClick={(event)=>  {   
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxAllowCustom"] = event.target.checked;
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        if(event.target.checked){
                                                                            this.setState({allowCustom: "yes"});                                                                            
                                                                        } 
                                                                        else { 
                                                                            this.setState({allowCustom: "no"}); 
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.allowCustom == "yes") ? "left" : "right"}}>{this.state.allowCustom} </span>                                    
                                    </label>  
                                </div>
                                <div className="form-group">
                                    <label><b>Default Value</b></label>
                                    <textarea class="form-control rounded-0" 
                                                id="checkboxTextarea3" 
                                                rows="3"
                                                value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxDefaultValue"] } 
                                                onChange={(event) =>    {
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxDefaultValue"] = event.target.value;
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                            console.log("Display Components", this.context.displayComponents);
                                                                        }
                                                        }
                                    />
                                </div>
                                <div className="form-group">
                                    <label><b>Layout</b></label><br></br>
                                        <input type="radio" 
                                                id="verticalcheckbox" 
                                                checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] } 
                                                onClick={(event)=> {
                                                                    
                                                                        if(event.target.checked){ 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] = event.target.checked; 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"] = false;
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxLayout"] =  [   
                                                                                {"vertical": this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"]},
                                                                                {"horizontal": this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"]},
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                            console.log("Display Components", this.context.displayComponents);  
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <label for="verticalcheckbox">Vertical</label>
                                        <input type="radio" 
                                                id="horizontalcheckbox" 
                                                checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"] }
                                                onClick={(event)=> { 
                                                                        if(event.target.checked){
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"] = false; 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxLayout"] =  [   
                                                                                {"vertical": this.context.displayComponents[this.props.checkboxIndex]["checkboxVertical"]},
                                                                                {"horizontal": this.context.displayComponents[this.props.checkboxIndex]["checkboxHorizontal"]},
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                                            console.log("Display Components", this.context.displayComponents); 
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <label for="horizontalcheckbox">Horizontal</label>                                   
                                </div>
                                <div className="form-group">
                                    <label><b>Toggle</b></label>
                                    <label className="switch">
                                        <input type="checkbox"
                                                checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxToggle"] } 
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxToggle"] = event.target.checked;
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        if(event.target.checked){
                                                                            this.setState({toggle: "yes"}); 
                                                                             
                                                                        } 
                                                                        else {
                                                                            this.setState({toggle: "no"}); 
                                                                        } 
                                                                    }
                                                        }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.toggle == "yes") ? "left" : "right"}}>{this.state.toggle}</span>     
                                    </label>
                                </div>
                                <div className="form-group">
                                    <label><b>Return Value</b></label><br></br>
                                        <input type="radio" 
                                            id="valuecheckbox" 
                                            value="valuecheckbox"
                                            checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxValue"] } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxValue"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"] = false; 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxBoth"] = false; 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] =  [   
                                                                            {"value": this.context.displayComponents[this.props.checkboxIndex]["checkboxValue"]},
                                                                            {"label": this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"]},
                                                                            {"bothArray": this.context.displayComponents[this.props.checkboxIndex]["checkboxBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        // this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"] = [{"value" : this.context.displayComponents[this.props.checkboxIndex]["checkboxvalue"]}, {"label": this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"]}, {"bothArray": this.context.displayComponents[this.props.checkboxIndex]["checkboxboth"]} ]; this.context.setReturnValueCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"]); } }}/>
                                                                    }
                                                                }
                                                    }
                                        />
                                        <label for="valuecheckbox">Value</label>
                                        <input type="radio" 
                                            id="labelcheckbox" 
                                            value="valuecheckbox"
                                            checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"] } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxValue"] = false;
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxBoth"] = false; 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] =  [   
                                                                            {"value": this.context.displayComponents[this.props.checkboxIndex]["checkboxValue"]},
                                                                            {"label": this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"]},
                                                                            {"bothArray": this.context.displayComponents[this.props.checkboxIndex]["checkboxBoth"]}
                                                                        ]                                                                        
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        // this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"] = [{"value" : this.context.displayComponents[this.props.checkboxIndex]["checkboxvalue"]}, {"label": this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"]}, {"bothArray": this.context.displayComponents[this.props.checkboxIndex]["checkboxboth"]} ]; this.context.setReturnValueCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"]); 
                                                                    }
                                                                }
                                                    }
                                        />                                                                    
                                        <label for="labelcheckbox">Label</label>
                                        <input type="radio" 
                                                id="botharraycheckbox" 
                                                value="valuecheckbox" 
                                                checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxBoth"] } 
                                                onClick={(event) => { 
                                                                        if(event.target.checked) { 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxValue"] = false; 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"] = false; 
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxBoth"] = event.target.checked;
                                                                            this.context.displayComponents[this.props.checkboxIndex]["checkboxReturnFormat"] =  [   
                                                                                {"value": this.context.displayComponents[this.props.checkboxIndex]["checkboxValue"]},
                                                                                {"label": this.context.displayComponents[this.props.checkboxIndex]["checkboxLabel"]},
                                                                                {"bothArray": this.context.displayComponents[this.props.checkboxIndex]["checkboxBoth"]}
                                                                            ]
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                            console.log("Display Components", this.context.displayComponents);
                                                                            // this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"] = [{"value" : this.context.displayComponents[this.props.checkboxIndex]["checkboxvalue"]}, {"label": this.context.displayComponents[this.props.checkboxIndex]["checkboxlabel"]}, {"bothArray": this.context.displayComponents[this.props.checkboxIndex]["checkboxboth"]} ]; this.context.setReturnValueCheckBoxArray(this.context.displayComponents[this.props.checkboxIndex]["checkboxreturn"]); 
                                                                        } 
                                                                    }
                                                        } 
                                        />
                                        <label for="botharraycheckbox">Both (Array)</label>
                                </div>
                                <div className="form-group">
                                    <label><b>Conditional Logic</b></label>
                                    <label className="switch">
                                        <input type="checkbox"
                                                checked={ this.context.displayComponents[this.props.checkboxIndex]["checkboxConditionalLogic"] } 
                                                onClick={(event)=>  { 
                                                                        this.context.displayComponents[this.props.checkboxIndex]["checkboxConditionalLogic"] = event.target.checked;
                                                                        console.log("Display Components", this.context.displayComponents); 
                                                                        if(event.target.checked){
                                                                            this.setState({conditionalLogic: "yes"});                                                              
                                                                        }
                                                                        else {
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
                                                    <input className="form-control" 
                                                            type="number" 
                                                            id="checkboxwrapperattributeswidth" 
                                                            name="checkboxwrapperattributeswidth"
                                                            value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"] } 
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"] = event.target.value; 
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"]}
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
                                                    <input className="form-control" 
                                                            type="text" 
                                                            id="checkboxwrapperattributesclass" 
                                                            name="checkboxwrapperattributesclass"
                                                            value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"] } 
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"] = event.target.value;
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"]}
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
                                                    <input className="form-control" 
                                                            type="text" 
                                                            id="checkboxwrapperattributesid" 
                                                            name="checkboxwrapperattributesid"
                                                            value={ this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"] } 
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"] = event.target.value;
                                                                                    this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.checkboxIndex]["checkboxWrapperAttributesId"]}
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
                                                    (this.state.showCheckboxComponentFields) ? 
                                                        this.setState({showCheckboxComponentFields: false}) : 
                                                        this.setState({showCheckboxComponentFields: true}); 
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