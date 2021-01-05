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
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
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
            <div className="border rounded mx-auto my-auto" id="text">
                <div className="float-left">
                    <label className="px-2 py-2 mx-1 my-1" for="textarea"><i className="fa fa-bars float-left mt-1 ml-3 mr-4" aria-hidden="true"></i><b>Text Area</b></label><br></br>
                </div>
                <div className="float-right d-flex flex-row-reverse">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle float-right fa-lg px-2 py-2 mx-1 my-1" 
                        aria-hidden="true" 
                        onClick={(event)=>{
                                            this.context.displayComponents.splice(this.props.textAreaIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                        }
                                }
                    ></i>
                    {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1" 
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
                    ></i> */}
                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1" 
                        onClick={(event) => {
                                                this.context.displayComponents.splice(this.props.textAreaIndex, 0, {"field_name": "textarea"}); 
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                }
                    ></i>
                </div>
                <br></br>
                    {/* <input 
                        type="text" 
                        id="textarea" 
                        className="form-control" 
                        name="textarea" 
                        style={{display: (this.state.showTextAreaComponentFields) ? "none" : "block"}}
                    />
                     */}
                        <div className="container mt-3 pt-3">
                            <div className="row justify-content-md-center">
                                {(this.state.showSmartView) ?
                                <div className="col-md-12 text-center bg-light">
                                <>
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto" for="textareafieldlabel"><b>Field Label</b></label>
                                        <input 
                                            className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                            type="text" 
                                            placeholder="Field Label"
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
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto" for="textareafieldname"><b>Field Name</b></label>
                                        <input 
                                            className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                            type="text" 
                                            id="textareaname" 
                                            placeholder="Field Name"
                                            name="textareaname" 
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaName"]}
                                            onClick = {(event) => {
                                                console.log("Text Name", this.context.displayComponents[this.props.textAreaIndex]["textAreaName"]);
                                                if(this.context.displayComponents[this.props.textAreaIndex]["textAreaName"] === "" || this.context.displayComponents[this.props.textAreaIndex]["textAreaName"] === undefined) {
                                                    this.context.displayComponents[this.props.textAreaIndex]["textAreaName"] = this.context.displayComponents[this.props.textAreaIndex]["textAreaLabel"].toLowerCase().replace(/ /g,"_");
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                            }}
                                            onChange={(event) => {
                                                                    this.context.displayComponents[this.props.textAreaIndex]["textAreaName"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                    }
                                        /><br></br>
                                    </div>
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label for="textareainstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                        <textarea 
                                            className="form-control float-left col-md-8"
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
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto" for="textarearequired"><b>Required</b></label>
                                        <input 
                                            className="mt-1 ml-2"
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
                                    <span>------------------Advanced </span>
                                    {(!this.state.showAdvancedView) ?
                                        <i className="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}></i>
                                    : (this.state.showAdvancedView) ?
                                        <i className="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}></i>
                                    : ""}
                                    <span>--------------------</span>
                                        
                                </> 
                                </div>: "" }
                                {(this.state.showAdvancedView) ?
                                <div className="col-md-12 text-center bg-light"> 
                                <>
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto"><b>Default Value</b></label>
                                        <input 
                                            className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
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
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto"><b>Placeholder Text</b></label>
                                        <input 
                                            className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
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
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto"><b>Character Limit</b></label>
                                        <input 
                                            className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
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
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto"><b>Rows</b></label>
                                        <input 
                                            className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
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
                                    {/* <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto"><b>New Lines</b></label>
                                        <Select 
                                            options={this.optionsNewLine} 
                                            className="col-md-8"
                                            value={this.context.displayComponents[this.props.textAreaIndex]["textAreaNewLines"]}
                                            onChange={(value) => { 
                                                                this.context.displayComponents[this.props.textAreaIndex]["texAreaNewLines"] = value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                    }
                                        >
                                        </Select>
                                    </div> */}
                                    {/* <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto" for="textareaconditional"><b>Conditional Logic</b></label><br></br>
                                        <div className="col-md-8 mx-auto my-auto">
                                            <label className="switch" for="textareaconditionallogic">
                                            <input 
                                                type="checkbox" 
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
                                    </div>
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                        <div className="col-md-8 d-flex">
                                            <div className="ml-2">
                                                <label className="border mb-0">width</label>
                                                    <input 
                                                        className="form-control" 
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
                                            <div className="ml-2">
                                                <label className="border mb-0">class</label>
                                                <input 
                                                    className="form-control" 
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
                                            <div className="ml-2">
                                                <label className="border mb-0">id</label>
                                                <input 
                                                    className="form-control" 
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
                                    </div> */}
                                    <button 
                                        type="button" 
                                        style={{backgroundColor: "#00a699",color: "white"}}
                                        className="btn btn-light btn-sm border float-right text-center" 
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
                                </></div>: ""}
                            </div>
                        </div> 
                    </div>     
            
        );
    }
}