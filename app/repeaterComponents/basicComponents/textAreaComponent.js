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
            deletedCustomSubFieldStatus: false,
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

    async deleteCustomSubFields(deletedFieldIndex, fieldName){
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.field_index === deletedFieldIndex) {
                    this.state.deletedCustomSubFieldStatus = true;
                    this.setState({deletedCustomSubFieldStatus: this.state.deletedCustomSubFieldStatus});
                }
            }
        )
        if(this.state.deletedCustomSubFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('group_name', this.context.addNewFieldGroupName);
            formData.set('field_name', fieldName);
            formData.set('type', 'group');
            try {
                const response = await axios({
                    method: 'post',
                    url: ajaxurl,
                    data: formData,
                    config: { headers: { 'Content-Type': 'multipart/form-data' } }
                });
                console.log("Delete Field Response", response);
            }        
            catch(e) {
                console.log("Exception", e);
            }
        }

    }


    render() {
        return(
            <div className="row border rounded mx-auto my-auto" id="text">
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
                <label className="nopadding" for="textarea"><i className="fa fa-bars float-left ml-3 mr-3" aria-hidden="true"></i><b>Text Area : {(this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaLabel"] : ""}</b></label><br></br>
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
                                            this.deleteCustomSubFields(this.context.displayRepeaterComponents[this.props.textAreaIndex].field_index, this.context.displayRepeaterComponents[this.props.textAreaIndex].textAreaName);
                                            this.context.displayRepeaterComponents.splice(this.props.textAreaIndex, 1); 
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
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
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                this.context.displayRepeaterComponents.splice(this.props.textAreaIndex, 0, {"field_name": "textarea"}); 
                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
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
                                    value={this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaLabel"] = event.target.value;
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                            console.log("Display Group Components", this.context.displayRepeaterComponents); 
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
                                    value={this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaName"]);
                                        if(this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaName"] === "" || this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaName"] === undefined) {
                                            this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaName"] = this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaName"] = event.target.value;
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                            console.log("Display Group Components", this.context.displayRepeaterComponents); 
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
                                    value={this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaRequired"] = event.target.checked;
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                        console.log("Display Group Components", this.context.displayRepeaterComponents);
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
                                        value={this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaInstructions"] = event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Group Components", this.context.displayRepeaterComponents);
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
                                        value={this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaDefaultValue"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaDefaultValue"] = event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Group Components", this.context.displayRepeaterComponents); 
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
                                        value={this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaPlaceholderText"]}
                                        onChange={(event)=>{   
                                                            this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaPlaceholderText"] = event.target.value;
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                            console.log("Display Group Components", this.context.displayRepeaterComponents); 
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
                                        value={this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaCharacterLimit"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaCharacterLimit"] = event.target.value;
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                            console.log("Display Components", this.context.displayRepeaterComponents); 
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
                                        value={this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaRows"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayRepeaterComponents[this.props.textAreaIndex]["textAreaRows"] = event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Group Components", this.context.displayRepeaterComponents); 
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
        );
    }
}