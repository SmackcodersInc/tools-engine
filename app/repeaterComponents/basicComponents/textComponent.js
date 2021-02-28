import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class TextFieldComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTextComponentFields: false,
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

    makeid(length) {
        var result           = '';
        var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var charactersLength = characters.length;
        for ( var i = 0; i < length; i++ ) {
           result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }


    render() {
        {console.log("Text Field Index", this.props.textFieldIndex, this.context.displayRepeaterComponents[this.props.textFieldIndex])}
        return(            
            <div className="row border rounded mx-auto my-auto nopadding" id="text">            
                <div className="col-md-10 float-left nopadding"
                        style={{cursor: "pointer"}}
                        onClick={(event)=>{ 
                            if(this.state.showSmartView) {
                                this.setState({showSmartView: false});
                                this.setState({showAdvancedView: false});
                            }
                            else {
                                this.setState({showSmartView: true});                                
                            }
                        }
                    }
                >        
                    <label className="nopadding" for="textfield"> <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg><b>Text Field : {(this.context.displayRepeaterComponents[this.props.textFieldIndex]["textLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.textFieldIndex]["textLabel"] : "" }</b></label><br></br>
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
            
                    <i className="fa fa-times-circle px-2" 
                        style={{cursor: "pointer"}} 
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.deleteCustomSubFields(this.context.displayRepeaterComponents[this.props.textFieldIndex].field_index, this.context.displayRepeaterComponents[this.props.textFieldIndex].textName);
                                            this.context.displayRepeaterComponents.splice(this.props.textFieldIndex, 1); 
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);                                    
                                        }
                                }
                    ></i>
                    {/* <i className="fa fa-pencil-square fa-lg px-2 py-2 mx-1 my-1" 
                        aria-hidden="true" 
                        onClick={(event) => { 
                                                if(this.state.showCloseField) { 
                                                    this.setState({showCloseField: false}); 
                                                } 
                                                else { 
                                                    this.setState({showCloseField: true}); 
                                                } 
                                                (this.state.showTextComponentFields) ? 
                                                    this.setState({showTextComponentFields: false}) : 
                                                    this.setState({showTextComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                            this.context.displayRepeaterComponents.splice(this.props.textFieldIndex, 0, {"field_name": "textfield"}); 
                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                        }
                                }
                    ></i>
                </div> 
                               
                <br></br>
                {/* <input 
                    type="text" 
                    className="form-control" 
                    id="textfield" 
                    name="textfield" 
                    style={{display: (this.state.showTextComponentFields) ? "none" : "block"}} 
                /> */}
                {(this.state.showSmartView) ?
                <div className="container justify-content-md-center mt-2 pt-3 bg-light">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="textfieldlabel"><b>Field Label</b></label>
                            <input 
                                type="text" 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                id="textfieldlabel" 
                                name="textlabel"
                                placeholder="Field Label"
                                value={ (this.context.displayRepeaterComponents[this.props.textFieldIndex]["textLabel"] != undefined ) ? this.context.displayRepeaterComponents[this.props.textFieldIndex]["textLabel"] : ""  }
                                onChange={(event) => { 
                                                        this.context.displayRepeaterComponents[this.props.textFieldIndex]["textLabel"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Group Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="textfieldname"><b>Field Name</b></label>
                            <input 
                                type="text" 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                id="textfieldname" 
                                name="textname"
                                placeholder="Field Name"                           
                                value={ this.context.displayRepeaterComponents[this.props.textFieldIndex]["textName"] }
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayRepeaterComponents[this.props.textFieldIndex]["textName"]);
                                    if(this.context.displayRepeaterComponents[this.props.textFieldIndex]["textName"] === "" || this.context.displayRepeaterComponents[this.props.textFieldIndex]["textName"] === undefined) {
                                        this.context.displayRepeaterComponents[this.props.textFieldIndex]["textName"] = this.context.displayRepeaterComponents[this.props.textFieldIndex]["textLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    }
                                }}
                                onChange={(event) => {                                                          
                                                        this.context.displayRepeaterComponents[this.props.textFieldIndex]["textName"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Group Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="textrequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="textrequired" 
                                name="textrequired" 
                                value={this.context.displayRepeaterComponents[this.props.textFieldIndex]["textRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayRepeaterComponents[this.props.textFieldIndex]["textRequired"] = event.target.checked;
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
                                <label for="textinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="textinstructions" 
                                    name="textinstructions" rows="4" cols="25" 
                                    value={this.context.displayRepeaterComponents[this.props.textFieldIndex]["textInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.textFieldIndex]["textInstructions"] = event.target.value;
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Group Components", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                                />                                    
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textdefaultvalue"><b>Default Value</b></label>
                                <input 
                                    type="text" 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    id="textdefaultvalue" 
                                    name="textdefaultvalue" 
                                    value={this.context.displayRepeaterComponents[this.props.textFieldIndex]["textDefaultValue"]}
                                    onChange={(event) => { 
                                                            this.context.displayRepeaterComponents[this.props.textFieldIndex]["textDefaultValue"] = event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Group Components", this.context.displayRepeaterComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textplaceholdertext"><b>Placeholder Text</b></label>
                                <input 
                                    type="text" 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    id="textplaceholdertext" 
                                    name="textplaceholdertext" 
                                    value={ this.context.displayRepeaterComponents[this.props.textFieldIndex]["textPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayRepeaterComponents[this.props.textFieldIndex]["textPlaceholderText"] = event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Group Components", this.context.displayRepeaterComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textprepend"><b>Prepend</b></label>
                                <input 
                                    type="text" 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    id="textprepend" 
                                    name="textprepend" 
                                    value={this.context.displayRepeaterComponents[this.props.textFieldIndex]["textPrepend"]}
                                    onChange={(event) => { 
                                                            this.context.displayRepeaterComponents[this.props.textFieldIndex]["textPrepend"] = event.target.value;
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Group Components", this.context.displayRepeaterComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textappend"><b>Append</b></label>
                                <input 
                                    type="text" 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    id="textappend" 
                                    name="textappend" 
                                    value={this.context.displayRepeaterComponents[this.props.textFieldIndex]["textAppend"]}
                                    onChange={(event) => { 
                                                            this.context.displayRepeaterComponents[this.props.textFieldIndex]["textAppend"] = event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Group Components", this.context.displayRepeaterComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            
                        </div>
                    </div>
                </div>
                : "" }                
            </div>
        );
    }
}