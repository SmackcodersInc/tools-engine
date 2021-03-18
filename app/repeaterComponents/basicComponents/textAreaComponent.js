        import React, { Component } from 'react';
        import Select from 'react-select';
        import { AppContext } from '../../context.js';
        import axios from 'axios';
        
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
                    deletedCustomFieldStatus: false,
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
                    (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length > 0) ?
                    <div className="row border rounded mx-auto my-auto" id="text">
                        {console.log("Repeater Repeater Text Area")}
                    <div className="col-md-10 float-left nopadding"
                        style={{cursor: "pointer"}}
                        onClick={(event)=>{ 
                                if(this.state.showSmartView) {
                                    this.setState({showSmartView: false})
                                    this.setState({showAdvancedView: false})
                                }
                                else {
                                    this.setState({showSmartView: true})
                                }
                            }
                        }
                    >
                    <label className="nopadding" for="textarea"><i className="fa fa-bars float-left ml-3 mr-3" aria-hidden="true"></i><b>Text Area : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaLabel"] : ""}</b></label><br></br>
                    </div>
                    <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                        {(!this.state.showSmartView) ?
                            <i class="fa fa-caret-down px-2"
                                style={{cursor: "pointer"}}
                                aria-hidden="true" 
                                onClick={(event) => {
                                                        this.setState({showSmartView: true});
                                                    }
                                        }
                            ></i> :
                            (this.state.showSmartView) ?
                            <i class="fa fa-caret-up px-2"
                                style={{cursor: "pointer"}}
                                aria-hidden="true" 
                                onClick={(event) => {
                                                    this.setState({showSmartView: false, showAdvancedView: false});
                                                    }
                                        }
                            ></i>
                        : "" }
                        <i className="fa fa-times-circle float-right px-2" 
                            aria-hidden="true"
                            style={{cursor: "pointer"}} 
                            onClick={(event)=>{
                                                this. deleteSubRepeaterUnderRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex].textAreaName, this.props.repeaterRepeaterIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterTextAreaIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                    }
                        ></i> 
                        <i className="fa fa-clone float-right px-2"
                                style={{cursor: "pointer"}} 
                                onClick={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterTextAreaIndex, 0, {"field_name": "textarea"}); 
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            ></i>
                            <i class="fa fa-arrows px-2" 
                                style={{cursor:"pointer"}}
                                aria-hidden="true"
                            ></i>
                        </div>
                        <br></br>
                        {(this.state.showSmartView) ?
                            <div className="container justify-content-md-center mt-2 pt-3 bg-light">
                                <div className="text-center">
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto" for="textareafieldlabel"><b>Field Label</b></label>
                                        <input 
                                            className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                            type="text" 
                                            placeholder="Field Label"
                                            id="textareafieldlabel" 
                                            name="textarealabel" 
                                            value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaLabel"]}
                                            onChange={(event) => {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaLabel"] = event.target.value;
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
                                            value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaName"]}
                                            onClick = {(event) => {
                                                console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaName"]);
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaName"] === undefined) {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaLabel"].toLowerCase().replace(/ /g,"_");
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                            }}
                                            onChange={(event) => {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaName"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                    }
                                        /><br></br>
                                    </div>
                                    <div className="form-group col-md-12 d-flex pl-0">
                                        <label className="col-md-4 text-left ml-3 my-auto" for="textarearequired"><b>Mandatory</b></label>
                                        <input 
                                            className="mt-1 ml-2"
                                            type="checkbox" 
                                            id="textarearequired" 
                                            name="textarearequired" 
                                            checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaRequired"]}
                                            onClick={(event)=>{ 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaRequired"] = event.target.checked;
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
                                </div>
                            </div>
                            : "" }
                            {(this.state.showAdvancedView) ?
                            <div className="container bg-light">
                                <div className="row justify-content-md-center">    
                                    <div className="col-md-12 text-center"> 
                                        <div className="form-group col-md-12 d-flex pl-0">
                                            <label for="textareainstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                            <textarea 
                                                className="form-control float-left col-md-8"
                                                id="textareainstructions" 
                                                name="textareainstructions" rows="4" cols="25" 
                                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaInstructions"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaInstructions"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        } 
                                            />
                                            <br></br>
                                        </div>
                                        <div className="form-group col-md-12 d-flex pl-0">
                                            <label className="col-md-4 text-left ml-3 my-auto"><b>Default Value</b></label>
                                            <input 
                                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                                type="textarea" 
                                                id="textareadefaultvalue" 
                                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaDefaultValue"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaDefaultValue"] = event.target.value; 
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
                                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaPlaceholderText"]}
                                                onChange={(event)=>{   
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaPlaceholderText"] = event.target.value;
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
                                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaCharacterLimit"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaCharacterLimit"] = event.target.value;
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
                                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaRows"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTextAreaIndex]["textAreaRows"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                        } 
                                                id="rows"
                                            />
                                        </div>
                                        </div>
                                </div>
                            </div>
                            : ""}
                    </div>
                    : "" 
                )
            }
        }
    