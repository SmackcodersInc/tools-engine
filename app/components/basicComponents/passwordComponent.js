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

    async deleteSubGroupCustomFields(deletedFieldIndex, fieldName, groupIndex) {
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.type === 'group' && groupIndex == index && fields.sub_fields != null) {
                    fields.sub_fields.map((subfields, subfieldsIndex) => {
                        if(subfields.field_index === deletedFieldIndex) {
                            this.state.deletedCustomFieldStatus = true;
                            this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                        }
                    })
                }
            })

        if(this.state.deletedCustomFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('parent_group_name', this.context.addNewFieldGroupName);
            formData.set('group_name', this.context.groupFields[groupIndex].name);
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

    async deleteSubRepeaterCustomFields(deletedFieldIndex, fieldName, repeaterIndex) {
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.type === 'repeater' && repeaterIndex == index) {
                    fields.sub_fields.map((subfields, subfieldsIndex) => {
                        if(subfields.field_index === deletedFieldIndex) {
                            this.state.deletedCustomFieldStatus = true;
                            this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                        }
                    })
                }
            })
        if(this.state.deletedCustomFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('parent_group_name', this.context.addNewFieldGroupName);
            formData.set('group_name', this.context.groupFields[repeaterIndex].name);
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
        return(
            (this.context.displayComponents[this.props.passwordIndex] !== undefined) ?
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
                    <b><label className="nopadding" for="password"><i className="fa fa-expeditedssl float-left ml-3 mr-3" aria-hidden="true"></i>Password: {(this.context.displayComponents[this.props.passwordIndex]["passwordLabel"] !== undefined) ? this.context.displayComponents[this.props.passwordIndex]["passwordLabel"] : ""}</label></b><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.passwordIndex].field_index, this.context.displayComponents[this.props.passwordIndex].passwordName);
                                            this.context.displayComponents.splice(this.props.passwordIndex, 1); 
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
                                                (this.state.showPasswordComponentFields) ? 
                                                    this.setState({showPasswordComponentFields: false}) : 
                                                    this.setState({showPasswordComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    {(this.props.pageType === "Home") ?
                    (this.context.displayComponents[this.props.passwordIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var setname = false;
                                                var altername;
                                                var labelpassword = this.context.displayComponents[this.props.passwordIndex].passwordLabel;
                                                var namepassword = this.context.displayComponents[this.props.passwordIndex].passwordName;
                                                if(this.context.displayComponents[this.props.passwordIndex].passwordtLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.passwordIndex].passwordLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelpassword.replace(labelpassword.slice(labelpassword.indexOf('copy'),labelpassword.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                if(this.context.displayComponents[this.props.passwordIndex].passwordtName !== undefined){
                                                    if(this.context.displayComponents[this.props.passwordIndex].passwordName.indexOf('copy') != -1){
                                                        setname = true;
                                                        altername = namepassword.replace(namepassword.slice(namepassword.indexOf('copy'),namepassword.length),'');
                                                    }
                                                    else{
                                                        setname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.passwordIndex + 1, 0, {"field_name": "password",
                                                "field_index" : `password${this.props.passwordIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.passwordIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "passwordLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.passwordIndex].cloneIndex
                                                : this.context.displayComponents[this.props.passwordIndex].passwordLabel+'copy'+ this.context.displayComponents[this.props.passwordIndex].cloneIndex,
                                                "passwordName" : setname ? 
                                                    altername + 'copy' + this.context.displayComponents[this.props.passwordIndex].cloneIndex
                                                : this.context.displayComponents[this.props.passwordIndex].passwordName+'copy'+ this.context.displayComponents[this.props.passwordIndex].cloneIndex,
                                                "passwordInstructions": this.context.displayComponents[this.props.passwordIndex].passwordInstructions,
                                                "passwordRequired" : this.context.displayComponents[this.props.passwordIndex].passwordRequired,
                                                "passwordPlaceholderText" : this.context.displayComponents[this.props.passwordIndex].passwordPlaceholderText,
                                                "passwordPrepend" : this.context.displayComponents[this.props.passwordIndex].passwordPrepend,
                                                "passwordAppend" : this.context.displayComponents[this.props.passwordIndex].passwordAppend
                                            }); 
                                            this.context.displayComponents[this.props.passwordIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                }
                    ></i>
                    :
                        ""
                    :""}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="passwordlabel" 
                                placeholder="Field Label"
                                name="passwordlabel" 
                                value={this.context.displayComponents[this.props.passwordIndex]["passwordLabel"]}
                                onChange={(event) => { 
                                                    this.context.displayComponents[this.props.passwordIndex]["passwordLabel"] = event.target.value;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="passwordname" 
                                name="passwordname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.passwordIndex]["passwordName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.passwordIndex]["passwordName"] === "" || this.context.displayComponents[this.props.passwordIndex]["passwordName"] === undefined) {
                                        this.context.displayComponents[this.props.passwordIndex]["passwordName"] = this.context.displayComponents[this.props.passwordIndex]["passwordLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.passwordIndex]["passwordName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="passwordrequired" 
                                name="passwordrequired" 
                                checked={this.context.displayComponents[this.props.passwordIndex]["passwordRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.passwordIndex]["passwordRequired"] = event.target.checked;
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
                        <div className="col-md-12 text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="passwordinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="passwordinstructions" 
                                    name="passwordinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.passwordIndex]["passwordInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.passwordIndex]["passwordInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordplaceholdertext" 
                                    value={ this.context.displayComponents[this.props.passwordIndex]["passwordPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.passwordIndex]["passwordPlaceholderText"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="passwordprepend">Prepend</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordprepend"  
                                    value={this.context.displayComponents[this.props.passwordIndex]["passwordPrepend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.passwordIndex]["passwordPrepend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordappend" 
                                    value={this.context.displayComponents[this.props.passwordIndex]["passwordAppend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.passwordIndex]["passwordAppend"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                            } 
                                />
                            </div>  
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="passwordconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="passwordconditionallogic">
                                        <input 
                                            type="checkbox" 
                                            id="passwwordconditionallogic" 
                                            name="passwordconditionallogic" 
                                            value={this.context.displayComponents[this.props.passwordIndex]["passwordConditionalLogic"] }
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.passwordIndex]["passwordConditionalLogic"] = event.target.checked;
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
                                <label className="col-md-4 text-left ml-3 my-auto">Wrapper Attributes</label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                            <input 
                                                className="form-control" 
                                                type="number" 
                                                id="passwordwrapperattributeswidth" 
                                                name="passwordwrapperattributeswidth" 
                                                value={this.context.displayComponents[this.props.passwordIndex]["passwordWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.passwordIndex]["passwordWrapperAttributesWidth"] =event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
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
                                            value={this.context.displayComponents[this.props.passwordIndex]["passwordWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.passwordIndex]["passwordWrapperAttributesClass"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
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
                                            value={this.context.displayComponents[this.props.passwordIndex]["passwordWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.passwordIndex]["passwordWrapperAttributesId"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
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
            :
            (this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) ? 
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
                    <label className="nopadding" for="password"><i className="fa fa-expeditedssl float-left ml-3 mr-3" aria-hidden="true"></i>Password: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordLabel"] : ""}</label><br></br>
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
                                            this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordName, this.props.groupFieldIndex);
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupPasswordIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i> 
                    {(this.props.pageType === "Home") ?
                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordLabel != ""){
                                    setlabelname = this.context.displayComponents[this.props.groupPasswordIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].cloneIndex;
                                }
                                else{
                                    setlabelname = this.context.displayComponents[this.props.groupPasswordIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordLabel;
                                }

                            }
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupPasswordIndex + 1 , 0, {"field_name": "password",
                                            "field_index" : `password${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "passwordLabel" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordLabel === undefined ?
                                                alterlabel : setlabelname,
                                                "passwordName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordName,
                                                "passwordInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordInstructions,
                                                "passwordPlaceholderText" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordPlaceholderText,
                                                "passwordPrepend" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordPrepend,
                                                "passwordAppend" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].passwordAppend
                                        }); 
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex].cloneIndex++ ;
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    :
                    "":
                    ""}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="passwordlabel" 
                                placeholder="Field Label"
                                name="passwordlabel" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordLabel"]}
                                onChange={(event) => { 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordLabel"] = event.target.value;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="passwordname" 
                                name="passwordname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="passwordrequired" 
                                name="passwordrequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordRequired"] = event.target.checked;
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
                        <div className="col-md-12 text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="passwordinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="passwordinstructions" 
                                    name="passwordinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordplaceholdertext" 
                                    value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordPlaceholderText"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="passwordprepend">Prepend</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordprepend"  
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordPrepend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordPrepend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordappend" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordAppend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPasswordIndex]["passwordAppend"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                            } 
                                />
                            </div>  
                            </div>                     
                    </div>
                </div>
                : ""}  
            </div>
            : 
            (this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) ? 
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
                    <label className="nopadding" for="password"><i className="fa fa-expeditedssl float-left ml-3 mr-3" aria-hidden="true"></i>Password: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordLabel"] : ""}</label><br></br>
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
                                            this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex].passwordName, this.props.repeaterFieldIndex);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterPasswordIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i> 
                     {(this.props.pageType === "Home")
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterPasswordIndex, 0, {"field_name": "password"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    : ""
                    }
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="passwordlabel" 
                                placeholder="Field Label"
                                name="passwordlabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordLabel"]}
                                onChange={(event) => { 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordLabel"] = event.target.value;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="passwordname" 
                                name="passwordname" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="passwordrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="passwordrequired" 
                                name="passwordrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordRequired"] = event.target.checked;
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
                        <div className="col-md-12 text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="passwordinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="passwordinstructions" 
                                    name="passwordinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordplaceholdertext" 
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordPlaceholderText"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="passwordprepend">Prepend</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordprepend"  
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordPrepend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordPrepend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="passwordappend" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordAppend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPasswordIndex]["passwordAppend"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                            } 
                                />
                            </div>  
                            </div>                     
                    </div>
                </div>
                : ""}  
            </div>
            : ""
        );
    }
}