import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class MessageComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showMessageComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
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
                }>
                    <label className="nopadding" for="message"><i className="fa fa-commenting float-left ml-3 mr-3" aria-hidden="true"></i><b>Message: {(this.context.displayRepeaterComponents[this.props.messageIndex]["messageLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.messageIndex]["messageLabel"] : ""}</b></label><br></br>
                </div> 
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle px-2"  
                        aria-hidden="true" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.deleteCustomSubFields(this.context.displayRepeaterComponents[this.props.messageIndex].field_index, this.context.displayRepeaterComponents[this.props.messageIndex].messageLabel);
                                            this.context.displayRepeaterComponents.splice(this.props.messageIndex, 1); 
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
                                                this.setState({showCloseField: true}); 
                                            } 
                                            (this.state.showMessageComponentFields) ? 
                                                this.setState({showMessageComponentFields: false}) : 
                                                this.setState({showMessageComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                            this.context.displayRepeaterComponents.splice(this.props.messageIndex, 0, {"field_name": "message"}); 
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                        }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="message" 
                    name="message" 
                    style={{display: (this.state.showMessageComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showMessageComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container justify-content-md-center bg-light mt-2 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="messagelabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="messagelabel" 
                                placeholder="Field Label"
                                name="messagelabel" 
                                value={ this.context.displayRepeaterComponents[this.props.messageIndex]["messageLabel"] }
                                onChange={(event) => { 
                                                        this.context.displayRepeaterComponents[this.props.messageIndex]["messageLabel"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        {/* <div className="form-group">
                            <label for="messagename">Field Name</label>
                            <input 
                                className="form-control" 
                                type="text" 
                                id="messagename" 
                                name="messagename" 
                                value={ this.context.displayRepeaterComponents[this.props.messageIndex]["messageName"] }
                                onChange={(event) => { 
                                                        this.context.displayRepeaterComponents[this.props.messageIndex]["messageName"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div> */}
                        {/* <div className="form-group">
                            <label for="messagerequired">Required</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="messagerequired" 
                                name="messagerequired" 
                                value={ this.context.displayRepeaterComponents[this.props.messageIndex]["messageRequired"] }
                                onClick={(event)=>{ 
                                                    this.context.displayRepeaterComponents[this.props.messageIndex]["messageRequired"] = event.target.checked; 
                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                    console.log("Display Components", this.context.displayRepeaterComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div> */}
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="messagearea" className="col-md-4 text-left ml-3 my-auto"><b>Message</b></label>
                            <textarea 
                                className="form-control col-md-8"
                                id="messagearea" 
                                name="messagearea" rows="4" cols="25"
                                value={ this.context.displayRepeaterComponents[this.props.messageIndex]["messageArea"] }
                                onChange={(event)=>{ 
                                                    this.context.displayRepeaterComponents[this.props.messageIndex]["messageArea"] = event.target.value; 
                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                    console.log("Display Components", this.context.displayRepeaterComponents); 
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
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>New Lines</b></label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                    className="text-align-left select"
                                    value={ this.context.displayRepeaterComponents[this.props.messageIndex]["messageNewLines"] }
                                    options={this.optionsNewLine} 
                                    onChange={(value) => { 
                                                            this.context.displayRepeaterComponents[this.props.messageIndex]["messageNewLines"] = value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents); 
                                                        }
                                            }
                                    >
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="messageescapehtml"><b>Escape HTML</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="messageareaescapehtml">
                                    <input 
                                        type="checkbox" 
                                        id="messageareaescapehtml" 
                                        name="messageareaescapehtml" 
                                        checked={ this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaEscapeHtml"] }
                                        onClick={(event)=>{
                                                            this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaEscapeHtml"] = event.target.checked;  
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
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
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="messageareaconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="messageareaconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="messageareaconditionallogic" 
                                        name="messageareaconditionallogic" 
                                        value={ this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaConditionalLogic"] }
                                        onClick={(event)=>{
                                                            this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaConditionalLogic"] = event.target.checked;  
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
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
                                                id="messageareawrapperattributeswidth" 
                                                name="messageareawrapperattributeswidth" 
                                                value={ this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesWidth"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesWidth"] =event.target.value; 
                                                                    this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesId"]}
                                                                    ]
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                    console.log("Display Components", this.context.displayRepeaterComponents);
                                                                }
                                                        }
                                            >                
                                            </input>
                                            <label className="border mb-0 ">%</label><br></br>
                                        </div>
                                        <div className="ml-2">
                                            <label className="border mb-0">class</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="messageareawrapperattributesclass" 
                                                name="messageareawrapperattributesclass" 
                                                value={ this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesClass"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesClass"] = event.target.value; 
                                                                    this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesId"]}
                                                                    ]
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                    console.log("Display Components", this.context.displayRepeaterComponents);
                                                                }
                                                        }
                                            >
                                            </input><br></br>
                                        </div>
                                        <div className="ml-2">
                                            <label className="border mb-0">id</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="messageareawrapperattributesid" 
                                                name="messageareawrapperattributesid" 
                                                value={ this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesId"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesId"] =event.target.value; 
                                                                    this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayRepeaterComponents[this.props.messageIndex]["messageAreaWrapperAttributesId"]}
                                                                    ]
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                    console.log("Display Components", this.context.displayRepeaterComponents);
                                                                }
                                                        }
                                            >
                                            </input>
                                        </div>
                                    </div>
                            </div> */}
                            {/* <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                onClick={(event)=>{ 
                                                this.setState({ showCloseField: false}); 
                                                (this.state.showMessageComponentFields) ? 
                                                    this.setState({showMessageComponentFields: false}) : 
                                                    this.setState({showMessageComponentFields: true}); 
                                                }
                                        } 
                            >
                                Close Field
                            </button>  */}
                        </div>
                    </div>
                </div>
                : "" } 
            </div> 
        );
    }
}