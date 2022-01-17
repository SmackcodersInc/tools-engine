import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';
import Select from "react-select";

export default class CloneComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
      
		this.state = {
            showcloneComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomFieldStatus: false,
            default :{ label: "Group(displays selected field in a group within this field)", value: "Group(displays selected field in a group within this field)" }
            
        }
    this.getclonefields();   
    }
    async getclonefields(){
        var formData = new FormData();
        formData.set('action', 'smack_clone_field');
        formData.set("securekey", window.smack_tools_engine_object.nonce);
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            var option =response.data;
            this.optionclonefield = option;
            this.optionclonedisplay = [{ label: "Group(displays selected field in a group within this field)", value: "Group(displays selected field in a group within this field)" },
            { label: "Seamless(replace this fields with selected fields)", value: "Seamless(replace this fields with selected fields)" },]
            

        }        
        catch(e) {
            console.log("Exception", e);
        }
    }
    async deleteCustomFields(deletedFieldIndex, fieldName){
        if(this.context.groupFields !== null) {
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
                formData.set('group_name', this.context.addNewFieldGroupPostName);
                formData.set('field_name', fieldName);
                formData.set("securekey", window.smack_tools_engine_object.nonce);
                try {
                    const response = await axios({
                        method: 'post',
                        url: ajaxurl,
                        data: formData,
                        config: { headers: { 'Content-Type': 'multipart/form-data' } }
                    });
                }        
                catch(e) {
                    console.log("Exception", e);
                }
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
        {var set_multiselect =true}
        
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
                    <label className="nopadding" for="clone"><svg className="float-left ml-3 mr-3" xmlns="https://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg>Clone: {(this.context.displayComponents[this.props.cloneFieldIndex]["cloneLabel"] !== undefined) ? this.context.displayComponents[this.props.cloneFieldIndex]["cloneLabel"] : ""}</label><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.cloneFieldIndex].field_index, this.context.displayComponents[this.props.cloneFieldIndex].cloneName);
                                            this.context.displayComponents.splice(this.props.cloneFieldIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                 {/*   {(this.props.pageType === "Home") ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelclone = this.context.displayComponents[this.props.cloneFieldIndex].cloneLabel;
                                                if(this.context.displayComponents[this.props.cloneFieldIndex].clonetLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.cloneFieldIndex].cloneLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelclone.replace(labelclone.slice(labelclone.indexOf('copy'),labelclone.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.cloneFieldIndex + 1, 0, {"field_name": "clone",
                                                "field_index" : `clone${this.props.cloneFieldIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.cloneFieldIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "cloneLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.cloneFieldIndex].cloneIndex
                                                : this.context.displayComponents[this.props.cloneFieldIndex].cloneLabel+'copy'+ this.context.displayComponents[this.props.cloneFieldIndex].cloneIndex,
                                                "cloneName" : this.context.displayComponents[this.props.cloneFieldIndex].cloneName,
                                                "cloneInstructions": this.context.displayComponents[this.props.cloneFieldIndex].cloneInstructions,
                                                "cloneRequired" : this.context.displayComponents[this.props.cloneFieldIndex].cloneRequired,
                                                "cloneDisplay" : this.context.displayComponents[this.props.cloneFieldIndex].cloneDisplay,
                                                "cloneFields" : this.context.displayComponents[this.props.cloneFieldIndex].cloneFields
                                            }); 
                                            this.context.displayComponents[this.props.cloneFieldIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                }
                    ></i>
                    :
                            ""}*/}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto clone_lable" for="clonelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="clonelabel" 
                                placeholder="Field Label"
                                name="clonelabel" 
                                value={this.context.displayComponents[this.props.cloneFieldIndex]["cloneLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.cloneFieldIndex]["cloneLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">   
                            <label className="col-md-4 text-left ml-3 my-auto clone_lable" for="clonename">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="clonename" 
                                name="clonename" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.cloneFieldIndex]["cloneName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.cloneFieldIndex]["cloneName"] === "" || this.context.displayComponents[this.props.cloneFieldIndex]["cloneName"] === undefined) {
                                        this.context.displayComponents[this.props.cloneFieldIndex]["cloneName"] = this.context.displayComponents[this.props.cloneFieldIndex]["cloneLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.cloneFieldIndex]["cloneName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
            
            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="clonerequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    type="checkbox" 
                                    className="mt-1 ml-2"
                                    id="clonerequired" 
                                    name="clonerequired" 
                                    checked={this.context.displayComponents[this.props.cloneFieldIndex]["cloneRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.cloneFieldIndex]["cloneRequired"] = event.target.checked;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : ""}
                            </span>
            </div>
            </div>
            : "" }
            {(this.state.showAdvancedView) ? 
                    <div className="container bg-light">
                        <div className="row justify-content-md-center">
                            <div className="col-md-12 text-center">
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label for="cloneinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control float-left col-md-8"
                                        id="cloneinstructions" 
                                        name="cloneinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.cloneFieldIndex]["cloneInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.cloneFieldIndex]["cloneInstructions"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                } 
                                    />                                    
                                    <br></br>
                                </div>
                                
                                <div className = "form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="clonefields">Fields</label>
                                <input type="hidden" id="select-hidden" name="clonefields"   value={this.context.displayComponents[this.props.cloneFieldIndex]["cloneFields"]}></input>   
                                    <Select
                                    isMulti = {set_multiselect}
                                    style = "width:300px;"
                                    options={this.optionclonefield}
                                    value = {this.context.displayComponents[this.props.cloneFieldIndex]["cloneFields"]}
                                    className="basic-multi-select col-md-8 text-left"
                                    classNamePrefix="select"                          
                                    onChange={(value)=>{this.context.displayComponents[this.props.cloneFieldIndex]["cloneFields"] = value;
                                        this.setState({cloneFieldData: this.context.displayComponents[this.props.cloneFieldIndex]["cloneFields"]}); }} 
                                />
                                    </div>
                                    <div className = "form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="clonedisplay">Display</label>
                                <input type="hidden" id="select-hidden" name="clonedisplay"   value={this.context.displayComponents[this.props.cloneFieldIndex]["cloneDisplay"]}></input>   
                                    <Select
                                    style = "width:300px;"
                                    options={this.optionclonedisplay}
                                    // value = {this.context.displayComponents[this.props.cloneFieldIndex]["cloneDisplay"]}
                                    value = {(this.context.displayComponents[this.props.cloneFieldIndex]["cloneDisplay"]) !== undefined ?
                                    this.context.displayComponents[this.props.cloneFieldIndex]["cloneDisplay"]
                                    :
                                    this.context.displayComponents[this.props.cloneFieldIndex]["cloneDisplay"]=this.state.default
                                   }
                                
                                    className="basic-multi-select col-md-8 text-left"
                                    classNamePrefix="select"                          
                                    onChange={(value)=>{this.context.displayComponents[this.props.cloneFieldIndex]["cloneDisplay"] = value;
                                        this.setState({cloneFieldData: this.context.displayComponents[this.props.cloneFieldIndex]["cloneDisplay"]}); }} 
                                />
                                    </div>
                                


                                
                            </div>
                        </div>
                    </div>
                    : "" }    

            </div>
    
                    
        );
        }

}