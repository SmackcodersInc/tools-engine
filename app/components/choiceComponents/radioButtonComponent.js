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
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.radioButtonIndex, 1); 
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
                                            } (this.state.showRadioButtonComponentFields) ? 
                                                    this.setState({showRadioButtonComponentFields: false}) : 
                                                    this.setState({showRadioButtonComponentFields: true})
                                        }
                            } 
                />
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.radioButtonIndex, 0, {"field_name": "radiobutton"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                />
                <input type="text" 
                        className="form-control" 
                        id="radiobutton" 
                        name="radiobutton" 
                        style={{display: (this.state.showRadioButtonComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showRadioButtonComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="radiobuttonlabel"><b>Field Label</b></label>
                                <input className="form-control" 
                                        type="text" 
                                        id="radiobuttonlabel" 
                                        name="radiobuttonlabel"
                                        value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div className="form-group">
                                <label for="radiobuttonname"><b>Field Name</b></label>
                                <input className="form-control" 
                                        type="text" 
                                        id="radiobuttonname" 
                                        name="radiobuttonname"
                                        value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonName"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                />
                                <br></br>
                            </div>
                            <div class="form-group">
                                <label for="radiobuttoninstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" 
                                            id="radiobuttoninstructions" 
                                            name="radiobuttoninstructions" 
                                            rows="4" 
                                            cols="25"
                                            value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonInstructions"] } 
                                            onChange={(event)=>  { 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonInstructions"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }} 
                                />
                                <br></br>
                            </div>
                            <div className="form-group">
                                <label for="radiobuttonrequired"><b>Required</b></label>
                                <input className="form-control" 
                                        type="checkbox" 
                                        id="radiobuttonrequired" 
                                        name="radiobuttonrequired" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonRequired"] }
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonRequired"] = event.target.checked; 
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
                                            id="radiobuttonchoices" 
                                            rows="3"
                                            value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonChoices"] } 
                                            onChange={(event)=> {
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonChoices"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    }
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Allow Null?</b></label>
                                <label className="switch">
                                    <input 
                                            type="checkbox" 
                                            onClick={(event)=>  {
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonAllownull"] = event.target.checked; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    if(event.target.checked){
                                                                        this.setState({allowNullRadioButton: "yes"}); 
                                                                    }
                                                                    else {
                                                                        this.setState({allowNullRadioButton: "no"});     
                                                                    } 
                                                                }
                                                    }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.allowNullRadioButton == "yes") ? "left" : "right"}}>{this.state.allowNullRadioButton}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Other</b></label>
                                <label className="switch">
                                    <input type="checkbox"
                                            checked = { this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonOther"] } 
                                            onClick={(event)=>  {
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonOther"] = event.target.checked; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    if(event.target.checked){
                                                                        this.setState({other: "yes"}); 
                                                                    }
                                                                    else {
                                                                        this.setState({other: "no"});       
                                                                    } 
                                                                }
                                                    }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.other == "yes") ? "left" : "right"}}>{this.state.other} </span>                                    
                                </label>  
                                <label> Add 'other' choice to allow for custom values </label> 
                            </div>
                            <div className="form-group">
                                <label><b>Default Value</b></label>
                                <input className="form-control" 
                                        type="text" 
                                        id="radiobuttondefaultvalue"
                                        value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonDefault"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonDefault"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                }
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Layout</b></label><br></br>
                                    <input type="radio" id="verticalradiobutton" value="vericalradiobutton" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] } 
                                        onClick={(event)=>  {
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"] = false; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLayout"] =  [   
                                                                        {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"]},
                                                                        {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"]},
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; 
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label for="verticalradiobutton">Vertical</label>
                                    <input type="radio" 
                                            id="horizontalradiobutton" 
                                            value="horizontalradiobutton" 
                                            checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked){ 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"] = event.target.checked; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"] = false; 
                                                                        this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                        // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"] = [ {"vertical": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvertical"]}, {"horizontal": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonhorizontal"]} ]; this.context.setLayoutRadioButtonArray(this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlayout"]); 
                                                                    } 
                                                                }
                                                    } 
                                    />
                                    <label for="horizontalradiobutton">Horizontal</label>
                            </div>
                            <div className="form-group">
                                <label><b>Return Value</b></label><br></br>
                                <input type="radio" id="valuereturnvalue"  value="valuereturnvalue" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonValue"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked){
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonValue"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"] = false; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonBoth"] = false;
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                        {"value": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonValue"]},
                                                                        {"label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"]},
                                                                        {"bothArray": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonBoth"]}
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonreturnvalue"] = [{"value" : this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvalue"]}, {"label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlabel"]}, {"bothArray": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonboth"]} ]; 
                                                                } 
                                                            }
                                                }
                                />
                                <label for="valuereturnvalue">Value</label>
                                <input type="radio" id="labelreturnvalue"  value="labelreturnvalue" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonBoth"] = false; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonValue"] = false; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                        {"value": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonValue"]},
                                                                        {"label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"]},
                                                                        {"bothArray": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonBoth"]}
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    // this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonreturnvalue"] = [{"value" : this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonvalue"]}, {"label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonlabel"]}, {"bothArray": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonboth"]} ]; 
                                                                }                                                             
                                                            }
                                                } 
                                />
                                <label for="labelreturnvalue">Label</label>
                                <input type="radio" id="botharrayreturnvalue" value="botharrayreturnvalue" 
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonBoth"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonBoth"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonValue"] = false; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"] = false; 
                                                                    this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonReturnFormat"] =  [   
                                                                        {"value": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonValue"]},
                                                                        {"label": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonLabel"]},
                                                                        {"bothArray": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonBoth"]}
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                } 
                                                            }
                                                } 
                                />
                                <label for="botharrayreturnvalue">Both (Array)</label>
                            </div>
                            <div className="form-group">
                                <label><b>Conditional Logic</b></label>
                                <label className="switch">
                                    <input type="checkbox"
                                        checked={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonConditionalLogic"] }
                                        onClick={(event)=>  {
                                                                this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonConditionalLogic"] = event.target.checked;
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
                                            <input className="form-control" 
                                                    type="number" 
                                                    id="radiobuttonwrapperattributeswidth" 
                                                    name="radiobuttonwrapperattributeswidth"
                                                    value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesWidth"] } 
                                                    onChange={(event)=> { 
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesWidth"] =event.target.value; 
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesId"]}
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
                                                    id="radiobuttonwrapperattributesclass" 
                                                    name="radiobuttonwrapperattributesclass"
                                                    value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesClass"] } 
                                                    onChange={(event)=> { 
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesClass"] = event.target.value; 
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesId"]}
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
                                                    id="radiobuttonwrapperattributesid" 
                                                    name="radiobuttonwrapperattributesid" 
                                                    value={ this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesId"] }
                                                    onChange={(event)=> { 
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesId"] =event.target.value; 
                                                                            this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributes"] =  [   
                                                                                {"width": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesWidth"]},
                                                                                {"class": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesClass"]},
                                                                                {"id": this.context.displayComponents[this.props.radioButtonIndex]["radiobuttonWrapperAttributesId"]}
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
                                                    (this.state.showRadioButtonComponentFields) ? 
                                                        this.setState({showRadioButtonComponentFields: false}) : 
                                                        this.setState({showRadioButtonComponentFields: true}); 
                                                }
                                            
                                    } 
                    >   Close Field
                    </button>
                : "" }
            </div> 
        );
    }
}																																																																																																																																																																																																																																																																							