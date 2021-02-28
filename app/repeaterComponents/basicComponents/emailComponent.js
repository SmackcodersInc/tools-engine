import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class EmailComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showEmailComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
            deletedCustomSubFieldStatus: false,
        }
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
                    <label className="nopadding" for="email"><i className="fa fa-envelope float-left ml-3 mr-3" aria-hidden="true"></i><b>Email: {(this.context.displayRepeaterComponents[this.props.emailIndex]["emailLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.emailIndex]["emailLabel"] : ""}</b></label><br></br>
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
                                                this.deleteCustomSubFields(this.context.displayRepeaterComponents[this.props.emailIndex].field_index, this.context.displayRepeaterComponents[this.props.emailIndex].emailName);
                                                this.context.displayRepeaterComponents.splice(this.props.emailIndex, 1); 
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
                                                (this.state.showEmailComponentFields) ? 
                                                    this.setState({showEmailComponentFields: false}) : 
                                                    this.setState({showEmailComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayRepeaterComponents.splice(this.props.emailIndex, 0, {"field_name": "email"}); 
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                        }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="email" 
                    name="email" 
                    style={{display: (this.state.showEmailComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showEmailComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emaillabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="emaillabel" 
                                placeholder="Field Label"
                                name="emaillabel" 
                                value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailLabel"]}
                                onChange={(event) => { 
                                                        this.context.displayRepeaterComponents[this.props.emailIndex]["emailLabel"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emailname"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="emailname" 
                                placeholder="Field Name"
                                name="emailname" 
                                value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayRepeaterComponents[this.props.emailIndex]["emailName"]);
                                    if(this.context.displayRepeaterComponents[this.props.emailIndex]["emailName"] === "" || this.context.displayRepeaterComponents[this.props.emailIndex]["emailName"] === undefined) {
                                        this.context.displayRepeaterComponents[this.props.emailIndex]["emailName"] = this.context.displayRepeaterComponents[this.props.emailIndex]["emailLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayRepeaterComponents[this.props.emailIndex]["emailName"] = event.target.value;
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emailrequired"><b>Mandatory</b></label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="emailrequired" 
                                name="emailrequired" 
                                value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayRepeaterComponents[this.props.emailIndex]["emailRequired"] = event.target.checked;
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
                        <div className="col-md-12 text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="emailinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="emailinstructions" 
                                    name="emailinstructions" rows="4" cols="25" 
                                    value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailInstructions"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.emailIndex]["emailInstructions"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Default Value</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emaildefaultvalue" 
                                    value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailDefaultValue"]}
                                    onChange={(event)=> { 
                                                            this.context.displayRepeaterComponents[this.props.emailIndex]["emailDefaultValue"] = event.target.value;
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                            console.log("Display Components", this.context.displayRepeaterComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Placeholder Text</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emailplaceholdertext" 
                                    value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailPlaceholderText"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.emailIndex]["emailPlaceholderText"] = event.target.value;
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Prepend</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emailprepend" 
                                    value={ this.context.displayRepeaterComponents[this.props.emailIndex]["emailPrepend"]}
                                    onChange={(event) => { 
                                                            this.context.displayRepeaterComponents[this.props.emailIndex]["emailPrepend"] = event.target.value;
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                            console.log("Display Components", this.context.displayRepeaterComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Append</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emailappend" 
                                    value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailAppend"]}
                                    onChange={(event) => { 
                                                            this.context.displayRepeaterComponents[this.props.emailIndex]["emailAppend"] = event.target.value;
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                            console.log("Display Components", this.context.displayRepeaterComponents); 
                                                        }
                                            }
                                ></input>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="emailconditionallogic"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="emailconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="emailconditionallogic" 
                                        name="emailconditionallogic" 
                                        value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayRepeaterComponents[this.props.emailIndex]["emailConditionalLogic"] = event.target.checked;
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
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
                                                id="emailwrapperattributeswidth" 
                                                name="emailwrapperattributeswidth" 
                                                value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayRepeaterComponents[this.props.emailIndex]["emailWrapperAttributesWidth"] =event.target.value; 
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                    console.log("Display Components", this.context.displayRepeaterComponents);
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
                                            id="emailwrapperattributesclass" 
                                            name="emailwrapperattributesclass" 
                                            value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.emailIndex]["emailWrapperAttributesClass"] = event.target.value; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                    }
                                        ></input><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="emailwrapperattributesid" 
                                            name="emailwrapperattributesid" 
                                            value={this.context.displayRepeaterComponents[this.props.emailIndex]["emailWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.emailIndex]["emailWrapperAttributesId"] =event.target.value; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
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
                                                    (this.state.showEmailComponentFields) ? 
                                                        this.setState({showEmailComponentFields: false}) : 
                                                        this.setState({showEmailComponentFields: true}); 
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
        );
    }
}