import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';

export default class TextAreaComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTextAreaComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        },
        this.optionsNewLine = [
            {
                options: [                
                    { label: "Automatically add paragraphs", value: "Automatically add paragraphs" },
                    { label: "Automatically add <br>", value: "Automatically add <br>" },
                    { label: "No Formatting", value: "No Formatting" },
                ]
            },
        ];
    }

    render() {
        return(
            <div className="border rounded" id="textarea">
                <label for="textarea">Text Area</label><br></br>
                    <i className="fa fa-times float-right" 
                        aria-hidden="true" 
                        onClick={(event)=>{
                                            this.context.displayComponents.splice(this.props.textAreaIndex, 1); 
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
                                                    this.setState({showCloseField: true})
                                                } 
                                                (this.state.showTextAreaComponentFields) ?
                                                    this.setState({showTextAreaComponentFields: false}) : 
                                                    this.setState({showTextAreaComponentFields: true})
                                            }
                                }
                    ></i>
                    <i className="fa fa-copy float-right" 
                        onClick={(event) => {
                                                this.context.displayComponents.splice(this.props.textAreaIndex, 0, {"field_name": "textarea"}); 
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                }
                    ></i>
                    <input 
                        type="text" 
                        id="textarea" 
                        className="form-control" 
                        name="textarea" 
                        style={{display: (this.state.showTextAreaComponentFields) ? "none" : "block"}}
                    />
                    
                    {(this.state.showTextAreaComponentFields) ?
                        <div className="container">
                            <div className="row justify-content-md-center">
                                <div className="col-md-12 text-center">
                                    <div className="form-group">
                                        <label for="textareafieldlabel"><b>Field Label</b></label>
                                        <input className="form-control" 
                                            type="text" 
                                            id="textareafieldlabel" 
                                            name="textarealabel" 
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaLabel"]}
                                            onChange={(event) => {
                                                                    this.context.displayComponents[this.props.textAreaIndex]["textAreaLabel"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                    }
                                        /><br></br>
                                    </div>
                                    <div className="form-group">
                                        <label for="textareafieldname"><b>Field Name</b></label>
                                        <input className="form-control" 
                                            type="text" 
                                            id="textareaname" 
                                            name="textareaname" 
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaName"]}
                                            onChange={(event) => {
                                                                    this.context.displayComponents[this.props.textAreaIndex]["textAreaName"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                    }
                                        /><br></br>
                                    </div>
                                    <div class="form-group">
                                        <label for="textareainstructions" className="mr-2"><b>Instructions</b></label>
                                        <textarea className="form-control text-center" 
                                            id="textareainstructions" 
                                            name="textareainstructions" rows="4" cols="25" 
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaInstructions"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.textAreaIndex]["textAreaInstructions"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    } 
                                        />
                                        <br></br>
                                    </div>
                                    <div className="form-group">
                                        <label for="textarearequired"><b>Required</b></label>
                                        <input className="form-control "
                                            type="checkbox" 
                                            id="textarearequired" 
                                            name="textarearequired" 
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaRequired"]}
                                            onClick={(event)=>{ 
                                                                this.context.displayComponents[this.props.textAreaIndex]["textAreaRequired"] = event.target.checked;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        /><br></br>
                                    </div>
                                    <div className="form-group">
                                        <label><b>Default Value</b></label>
                                        <input className="form-control" 
                                            type="textarea" 
                                            id="textareadefaultvalue" 
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaDefaultValue"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.textAreaIndex]["textAreaDefaultValue"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                    } 
                                        /><br></br>
                                    </div> 
                                    <div className="form-group">
                                        <label><b>Placeholder Text</b></label>
                                        <input className="form-control" 
                                            type="text" 
                                            id="textareaplaceholdertext" 
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaPlaceholderText"]}
                                            onChange={(event)=>{   
                                                                this.context.displayComponents[this.props.textAreaIndex]["textAreaPlaceholderText"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                    } 
                                        />                                   
                                    </div>
                                    <div className="form-group">
                                        <label><b>Character Limit</b></label>
                                        <input className="form-control" 
                                            type="number" 
                                            id="textareanumber" 
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaCharacterLimit"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.textAreaIndex]["textAreaCharacterLimit"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                    } 
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label><b>Rows</b></label>
                                        <input className="form-control" 
                                            placeholder="8" 
                                            type="number" 
                                            id="textarearows" 
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaRows"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.textAreaIndex]["textAreaRows"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                    } 
                                            id="rows"
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label><b>New Lines</b></label>
                                        <Select options={this.optionsNewLine} 
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaNewLines"]}
                                            onChange={(value) => { 
                                                                this.context.displayComponents[this.props.textAreaIndex]["texAreaNewLines"] = value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                    }
                                        >
                                        </Select>
                                    </div>
                                    <div className="form-group">
                                        <label for="textareaconditional"><b>Conditional Logic</b></label><br></br>
                                        <label className="switch" for="textareaconditionallogic">
                                        <input type="checkbox" 
                                            id="textareaconditionallogic" 
                                            name="textareaconditionallogic"
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaConditionalLogic"]} 
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.textAreaIndex]["textAreaConditionalLogic"] = event.target.checked; 
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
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
                                                    <input className="form-control" 
                                                        type="number"
                                                        id="textareawrapperattributeswidth" 
                                                        name="textareawrapperattributeswidth" 
                                                        value={this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperAttributesWidth"]}
                                                        onChange={(event)=>{ 
                                                                            this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperAttributesWidth"] =event.target.value; 
                                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                                            console.log("Display Components", this.context.displayComponents);
                                                                        }
                                                                }
                                                    ></input>
                                                <label className="border mb-0 ">%</label><br></br>
                                            </div>
                                            <div className="ml-5">
                                                <label className="border mb-0">class</label>
                                                <input className="form-control" 
                                                    type="text" 
                                                    id="textareawrapperattributesclass" 
                                                    name="textareawrapperattributesclass" 
                                                    value={this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperAttributesClass"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperAttributesClass"] = event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                ></input><br></br>
                                            </div>
                                            <div className="ml-5">
                                                <label className="border mb-0">id</label>
                                                <input className="form-control" 
                                                    type="text" 
                                                    id="textareawrapperattributesid" 
                                                    name="textareawrapperattributesid" 
                                                    value={this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperattributesId"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.textAreaIndex]["textAreaWrapperAttributesId"] =event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                ></input>
                                            </div>
                                        </div>
                                    </div>
                            </div>
                        </div> 
                    </div>            
                        : "" 
                    }
                    {(this.state.showCloseField) ?
                        <button 
                            type="button" 
                            className="btn btn-light btn-sm border float-bottom text-center" 
                            onClick={(event)=>{ 
                                                this.setState({ showCloseField: false});
                                                (this.state.showTextAreaComponentFields) ? 
                                                    this.setState({showTextAreaComponentFields: false}) : 
                                                    this.setState({showTextAreaComponentFields: true}); 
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