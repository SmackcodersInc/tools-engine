import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class ButtonGroupComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showButtonGroupComponentFields: false,
            showCloseField: false,
            conditionalLogic: "no",
            allowNullButtonGroup: "no",
            setLayout: [],
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="buttongroup">Button Group</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.buttonGroupIndex, 1); 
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
                                            (this.state.showButtonGroupComponentFields) ? 
                                                this.setState({showButtonGroupComponentFields: false}) : 
                                                this.setState({showButtonGroupComponentFields: true})
                                        }
                            } 
                />
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.buttonGroupIndex, 0, {"field_name": "buttongroup"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                />
                <input className="form-control" 
                        type="text" 
                        id="buttongroup" 
                        name="buttongroup" 
                        style={{display: (this.state.showButtonGroupComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showButtonGroupComponentFields) ?
                    <div className="container">
                        <div className="row justify-content-md-center">
                            <div className="col-md-12 text-center">
                                <div className="form-group">
                                    <label for="buttongrouplabel"><b>Field Label</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="buttongrouplabel" 
                                        name="buttongrouplabel"
                                        value={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] } 
                                        onChange={(event) =>    { 
                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group">
                                    <label for="buttongroupname"><b>Field Name</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="buttongroupname" 
                                        name="buttongroupname"
                                        value={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupName"] } 
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                    />
                                    <br></br>
                                </div>
                                <div class="form-group">
                                    <label for="buttongroupinstructions" className="mr-2"><b>Instructions</b></label>
                                    <textarea 
                                        className="form-control text-center" 
                                        id="buttongroupinstructions" 
                                        name="buttongroupinstructions" 
                                        rows="4" 
                                        cols="25"
                                        value = { this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupInstructions"] } 
                                        onChange={(event)=>  { 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupInstructions"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group">
                                    <label for="buttongrouprequired"><b>Required</b></label>
                                    <input 
                                        className="form-control" 
                                        type="checkbox" 
                                        id="buttongrouprequired" 
                                        name="buttongrouprequired"
                                        checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupRequired"] } 
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupRequired"] = event.target.checked; 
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
                                        id="buttongroupTextarea" 
                                        rows="3"
                                        value={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupChoices"] } 
                                        onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupChoices"] = event.target.value;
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
                                            checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupAllowNull"] } 
                                            onClick={(event)=>  {
                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupAllowNull"] = event.target.checked; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    if(event.target.checked){
                                                                        this.setState({allowNullButtonGroup: "yes"});  
                                                                    } 
                                                                    else {
                                                                        this.setState({allowNullButtonGroup: "no"}); 
                                                                    } 
                                                                }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.allowNullButtonGroup == "yes") ? "left" : "right"}}>{this.state.allowNullButtonGroup}</span>  
                                    </label>
                                </div>
                                <div className="form-group">
                                    <label><b>Default Value</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="defaultvalue"
                                        value={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupDefaultValue"] } 
                                        onChange={(event) => {
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupDefaultValue"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                />                                   
                                </div>
                                <div className="form-group">
                                    <label><b>Layout</b></label><br></br>                                    
                                        <input
                                            type="radio" 
                                            id="horizontalbuttongroup"  
                                            value="horizontalbuttongroup" 
                                            checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayoutHorizontal"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayoutHorizontal"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayoutVertical"] = false;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayoutVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayoutHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                                } }                                                   
                                        />
                                        <label for="horizontalbuttongroup">Horizontal</label>
                                        <input 
                                            type="radio" 
                                            id="verticalbuttongroup" 
                                            value="verticalbuttongroup" 
                                            checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayoutVertical"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayoutHorizontal"] = false;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayoutVertical"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayoutVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayoutHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                                } }                                                   
                                        />
                                        <label for="verticalbuttongroup">Vertical</label>
                                    
                                </div>
                                <div className="form-group">
                                    <label><b>Return Value</b></label><br></br>
                                        <input 
                                            type="radio" 
                                            id="valuebuttongroup"  
                                            value="valuebuttongroup" 
                                            checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueValue"] } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueValue"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueLabel"] = false;  
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueBothArray"] = false; 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] =  [   
                                                                            {"value": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueValue"]},
                                                                            {"label": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueLabel"]},
                                                                            {"bothArray": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueBothArray"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);                                                                                                                                            
                                                                        console.log("Display Components", this.context.displayComponents);                                                                         
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label for="valuebuttongroup">Value</label>
                                        <input 
                                            type="radio" 
                                            id="idbuttongroup"  
                                            value="idbuttongroup" 
                                            checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueLabel"] } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueValue"] = false;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueLabel"] = event.target.checked;  
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueBothArray"] = false;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] =  [   
                                                                            {"value": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueValue"]},
                                                                            {"label": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueLabel"]},
                                                                            {"bothArray": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueBothArray"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents); 
                                                                    } 
                                                                }
                                                    }
                                        />
                                        <label for="idbuttongroup">Label</label>
                                        <input 
                                            type="radio" 
                                            id="botharraybuttongroup"  
                                            value="botharraybuttongroup"  
                                            checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueBothArray"] } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueValue"] = false;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueLabel"] = false;  
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueBothArray"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] =  [   
                                                                            {"value": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueValue"]},
                                                                            {"label": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueLabel"]},
                                                                            {"bothArray": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValueBothArray"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }                                                          
                                                                }
                                                    }
                                        />
                                        <label for="botharraybuttongroup">Both (Array)</label>
                                </div>
                                <div className="form-group">
                                    <label><b>Conditional Logic</b></label>
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            checked = { this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupConditionalLogic"] }
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupConditionalLogic"] = event.target.checked; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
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
                                                            id="buttongroupwrapperattributeswidth" 
                                                            name="buttongroupwrapperattributeswidth" 
                                                            value={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"] } 
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"] =event.target.value; 
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"]}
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
                                                            id="buttongroupwrapperattributesclass" 
                                                            name="buttongroupwrapperattributesclass" 
                                                            value={this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"]}
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"] = event.target.value; 
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"]}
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
                                                            id="buttongroupwrapperattributesid" 
                                                            name="buttongroupwrapperattributesid"
                                                            value={this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"]} 
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"] =event.target.value;
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"]}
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
                                                    (this.state.showButtonGroupComponentFields) ? 
                                                        this.setState({showButtonGroupComponentFields: false}) : 
                                                        this.setState({showButtonGroupComponentFields: true}); 
                                                }
                                    } 
                    >   Close Field
                    </button>
                : "" }
            </div> 
        );
    }
}