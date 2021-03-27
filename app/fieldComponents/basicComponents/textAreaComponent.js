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
            textAreaComponentDetails: { }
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

    componentDidMount() {
        this.state.textAreaComponentDetails = this.props.value;
    }

    async deleteCustomFields(deletedFieldIndex, fieldName){
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.field_index === deletedFieldIndex) {
                    this.state.deletedCustomFieldStatus = true;
                    this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                }
            }
        )
        if(this.state.deletedCustomFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_field');
            formData.set('group_name', this.context.addNewFieldGroupName);
            formData.set('field_name', fieldName);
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
                {console.log("Text Area")}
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
                <label className="nopadding" for="textarea"><i className="fa fa-bars float-left ml-3 mr-3" aria-hidden="true"></i><b>Text Area : {(this.state.textAreaComponentDetails["label"] !== undefined) ? this.state.textAreaComponentDetails["label"] : ""}</b></label><br></br>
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
                            this.deleteCustomFields(this.context.fieldComponents[this.props.textAreaIndex].field_index, this.context.fieldComponents[this.props.textAreaIndex].name);
                            this.context.fieldComponents.splice(this.props.textAreaIndex, 1); 
                            this.context.setFieldComponents(this.context.fieldComponents);
                        }}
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
                            this.context.fieldComponents.splice(this.props.textAreaIndex, 0, {"field_name": "textarea"}); 
                            this.context.setFieldComponents(this.context.fieldComponents);
                        }}
                    ></i>
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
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
                                    value={this.state.textAreaComponentDetails["label"]}
                                    onChange={(event) => {
                                                            this.state.textAreaComponentDetails["label"] = event.target.value;
                                                            this.setState({textAreaComponentDetails: this.state.textAreaComponentDetails});
                                                            this.context.setFieldComponents(this.state.textAreaComponentDetails, this.props.textAreaIndex);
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
                                    value={this.state.textAreaComponentDetails["name"]}
                                    onClick = {(event) => {
                                        if(this.state.textAreaComponentDetails["name"] === "" || this.state.textAreaComponentDetails["name"] === undefined) {
                                            this.state.textAreaComponentDetails["name"] = this.state.textAreaComponentDetails["label"].toLowerCase().replace(/ /g,"_");
                                            this.setState({textAreaComponentDetails: this.state.textAreaComponentDetails});
                                            this.context.setFieldComponents(this.state.textAreaComponentDetails, this.props.textAreaIndex);
                                        }
                                    }}
                                    onChange={(event) => {
                                        this.state.textAreaComponentDetails["name"] = event.target.value;
                                        this.setState({textAreaComponentDetails: this.state.textAreaComponentDetails});
                                        this.context.setFieldComponents(this.state.textAreaComponentDetails, this.props.textAreaIndex); 
                                    }}
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textarearequired"><b>Mandatory</b></label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="textarearequired" 
                                    name="textarearequired" 
                                    checked={this.state.textAreaComponentDetails["required"]}
                                    onClick={(event)=>{ 
                                        this.state.textAreaComponentDetails["required"] = event.target.checked;
                                        this.setState({textAreaComponentDetails: this.state.textAreaComponentDetails});
                                        this.context.setFieldComponents(this.state.textAreaComponentDetails, this.props.textAreaIndex);  
                                    }}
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
                                        value={this.state.textAreaComponentDetails["instructions"]}
                                        onChange={(event)=>{ 
                                            this.state.textAreaComponentDetails["instructions"] = event.target.value; 
                                            this.setState({textAreaComponentDetails: this.state.textAreaComponentDetails});
                                            this.context.setFieldComponents(this.state.textAreaComponentDetails, this.props.textAreaIndex);
                                        }} 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Default Value</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        type="textarea" 
                                        id="textareadefaultvalue" 
                                        value={this.state.textAreaComponentDetails["default_value"]}
                                        onChange={(event)=>{ 
                                            this.state.textAreaComponentDetails["default_value"] = event.target.value;
                                            this.setState({textAreaComponentDetails: this.state.textAreaComponentDetails});
                                            this.context.setFieldComponents(this.state.textAreaComponentDetails, this.props.textAreaIndex);
                                        }} 
                                    /><br></br>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Placeholder Text</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="textareaplaceholdertext" 
                                        value={this.state.textAreaComponentDetails["placeholder"]}
                                        onChange={(event)=>{  
                                            this.state.textAreaComponentDetails["placeholder"] = event.target.value;
                                            this.setState({textAreaComponentDetails: this.state.textAreaComponentDetails});
                                            this.context.setFieldComponents(this.state.textAreaComponentDetails, this.props.textAreaIndex); 
                                        }} 
                                    />                                   
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Character Limit</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="number" 
                                        id="textareanumber" 
                                        value={this.state.textAreaComponentDetails["character_limit"]}
                                        onChange={(event)=>{ 
                                            this.state.textAreaComponentDetails["character_limit"] = event.target.value;
                                            this.setState({textAreaComponentDetails: this.state.textAreaComponentDetails});
                                            this.context.setFieldComponents(this.state.textAreaComponentDetails, this.props.textAreaIndex); 
                                        }} 
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Rows</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        placeholder="8" 
                                        type="number" 
                                        id="textarearows" 
                                        value={this.state.textAreaComponentDetails["rows"]}
                                        onChange={(event)=>{ 
                                            this.state.textAreaComponentDetails["rows"] = event.target.value;
                                            this.setState({textAreaComponentDetails: this.state.textAreaComponentDetails});
                                            this.context.setFieldComponents(this.state.textAreaComponentDetails, this.props.textAreaIndex); 
                                        }} 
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
                                {/* <button 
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
                                </button> */}
                            </div>
                        </div>
                    </div>
                    : ""}
            </div>
        )
    }
}