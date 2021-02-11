import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class PasswordComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showPasswordComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
            deletedCustomFieldStatus: false,
        }
    }

    async deleteCustomSubFields(deletedFieldIndex, fieldName){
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
                    <label className="nopadding" for="password"><i className="fa fa-expeditedssl float-left ml-3 mr-3" aria-hidden="true"></i><b>Password: {(this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordLabel"] : ""}</b></label><br></br>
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
                                            this.deleteCustomSubFields(this.context.displayRepeaterComponents[this.props.passwordIndex].field_index, this.context.displayRepeaterComponents[this.props.passwordIndex].passwordName);
                                            this.context.displayRepeaterComponents.splice(this.props.passwordIndex, 1); 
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
                                                (this.state.showPasswordComponentFields) ? 
                                                    this.setState({showPasswordComponentFields: false}) : 
                                                    this.setState({showPasswordComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayRepeaterComponents.splice(this.props.passwordIndex, 0, {"field_name": "password"}); 
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                        }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="password" 
                    name="password" 
                    style={{display: (this.state.showPasswordComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showPasswordComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordlabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="passwordlabel" 
                                placeholder="Field Label"
                                name="passwordlabel" 
                                value={this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordLabel"]}
                                onChange={(event) => { 
                                                    this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordLabel"] = event.target.value;
                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                    console.log("Display Components", this.context.displayRepeaterComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordname"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="passwordname" 
                                name="passwordname" 
                                placeholder="Field Name"
                                value={this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordName"]);
                                    if(this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordName"] === "" || this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordName"] === undefined) {
                                        this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordName"] = this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordName"] = event.target.value;
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                        console.log("Display Components", this.context.displayRepeaterComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordrequired"><b>Mandatory</b></label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="passwordrequired" 
                                name="passwordrequired" 
                                value={this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordRequired"] = event.target.checked;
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
                                <label for="passwordinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="passwordinstructions" 
                                    name="passwordinstructions" rows="4" cols="25" 
                                    value={this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordInstructions"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Placeholder Text</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordplaceholdertext" 
                                    value={ this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordPlaceholderText"] = event.target.value;
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                            console.log("Display Components", this.context.displayRepeaterComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="passwordprepend"><b>Prepend</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordprepend"  
                                    value={this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordPrepend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordPrepend"] = event.target.value; 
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
                                    id="passwordappend" 
                                    value={this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordAppend"]}
                                    onChange={(event) => { 
                                                            this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordAppend"] = event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents);  
                                                        }
                                            } 
                                />
                            </div>  
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="passwordconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="passwordconditionallogic">
                                        <input 
                                            type="checkbox" 
                                            id="passwwordconditionallogic" 
                                            name="passwordconditionallogic" 
                                            value={this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordConditionalLogic"] }
                                            onClick={(event)=>{
                                                                this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordConditionalLogic"] = event.target.checked;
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
                                                id="passwordwrapperattributeswidth" 
                                                name="passwordwrapperattributeswidth" 
                                                value={this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordWrapperAttributesWidth"] =event.target.value; 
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
                                            id="rangewrapperattributesclass" 
                                            name="rangewrapperattributesclass" 
                                            value={this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordWrapperAttributesClass"] = event.target.value; 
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
                                            id="rangewrapperattributesid" 
                                            name="rangewrapperattributesid" 
                                            value={this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.passwordIndex]["passwordWrapperAttributesId"] = event.target.value;
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                    }
                                        ></input>
                                    </div>
                                </div>
                            </div>    */}
                            {/* <button 
                                type="button" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                className="btn btn-light btn-sm border float-right text-center" 
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showPasswordComponentFields) ? 
                                                        this.setState({showPasswordComponentFields: false}) : 
                                                        this.setState({showPasswordComponentFields: true});
                                                }
                                        } 
                            >
                                Close Field
                            </button>   */}
                        </div>                     
                    </div>
                </div>
                : ""}  
            </div>  
        );
    }
}