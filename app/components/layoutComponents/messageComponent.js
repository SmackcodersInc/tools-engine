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
                formData.set('type', 'message');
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
    }

    async deleteSubGroupCustomFields(deletedFieldIndex, fieldName, groupIndex) {
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.type === 'group' && groupIndex == index) {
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
            (this.context.displayComponents[this.props.messageIndex] !== undefined)  ?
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
                    <b><label className="nopadding" for="message"><i className="fa fa-commenting float-left ml-3 mr-3" aria-hidden="true"></i>Message: {(this.context.displayComponents[this.props.messageIndex]["messageLabel"] !== undefined) ? this.context.displayComponents[this.props.messageIndex]["messageLabel"] : ""}</label></b><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.messageIndex].field_index, this.context.displayComponents[this.props.messageIndex].messageLabel);
                                            this.context.displayComponents.splice(this.props.messageIndex, 1); 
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
                                                this.setState({showCloseField: true}); 
                                            } 
                                            (this.state.showMessageComponentFields) ? 
                                                this.setState({showMessageComponentFields: false}) : 
                                                this.setState({showMessageComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    {(this.context.displayComponents[this.props.messageIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelmessage = this.context.displayComponents[this.props.messageIndex].messageLabel;
                                                if(this.context.displayComponents[this.props.messageIndex].messagetLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.messageIndex].messageLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelmessage.replace(labelmessage.slice(labelmessage.indexOf('copy'),labelmessage.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.messageIndex + 1, 0, {"field_name": "message",
                                                "field_index" : `message${this.props.messageIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.messageIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "messageLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.messageIndex].cloneIndex
                                                : this.context.displayComponents[this.props.messageIndex].messageLabel+'copy'+ this.context.displayComponents[this.props.messageIndex].cloneIndex,
                                                "messageArea" : this.context.displayComponents[this.props.messageIndex].messageArea,
                                                "messageNewLines": this.context.displayComponents[this.props.messageIndex].messageNewLines,
                                                "messageAreaEscapeHtml" : this.context.displayComponents[this.props.messageIndex].messageAreaEscapeHtml
                                            }); 
                                            this.context.displayComponents[this.props.messageIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                }
                    ></i>
                    :
                        ""}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="messagelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="messagelabel" 
                                placeholder="Field Label"
                                name="messagelabel" 
                                value={ this.context.displayComponents[this.props.messageIndex]["messageLabel"] }
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.messageIndex]["messageLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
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
                                value={ this.context.displayComponents[this.props.messageIndex]["messageName"] }
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.messageIndex]["messageName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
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
                                value={ this.context.displayComponents[this.props.messageIndex]["messageRequired"] }
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.messageIndex]["messageRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div> */}
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="messagearea" className="col-md-4 text-left ml-3 my-auto">Message</label>
                            <textarea 
                                className="form-control col-md-8"
                                id="messagearea" 
                                name="messagearea" rows="4" cols="25"
                                value = { this.context.displayComponents[this.props.messageIndex]["messageArea"] }
                                onChange={(event)=>{ 
                                                    this.context.displayComponents[this.props.messageIndex]["messageArea"] = event.target.value; 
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
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">New Lines</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                    className="text-align-left select"
                                    value={ this.context.displayComponents[this.props.messageIndex]["messageNewLines"] }
                                    options={this.optionsNewLine} 
                                    onChange={(value) => { 
                                                            this.context.displayComponents[this.props.messageIndex]["messageNewLines"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                    >
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="messageescapehtml">Escape HTML</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="messageareaescapehtml">
                                    <input 
                                        type="checkbox" 
                                        id="messageareaescapehtml" 
                                        name="messageareaescapehtml" 
                                        checked={ this.context.displayComponents[this.props.messageIndex]["messageAreaEscapeHtml"] }
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.messageIndex]["messageAreaEscapeHtml"] = event.target.checked;  
                                                            console.log("Display Components", this.context.displayComponents);
                                                            if(event.target.checked) { 
                                                                this.setState({toggleDisplay: "Yes"});
                                                            } 
                                                            else {
                                                                this.setState({toggleDisplay: "No"}); 
                                                            }
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign:
                                      this.context.displayComponents[
                                        this.props.messageIndex
                                        ].messageAreaEscapeHtml == true
                                          ? "left"
                                          : "right",paddingLeft:this.context.displayComponents[
                                            this.props.messageIndex
                                            ].messageAreaEscapeHtml == true
                                              ? "4px"
                                              : "30px"}}>{this.context.displayComponents[
                                            this.props.messageIndex
                                            ].messageAreaEscapeHtml == true?"yes":"no"}</span>                                 
                                    </label>
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="messageareaconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="messageareaconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="messageareaconditionallogic" 
                                        name="messageareaconditionallogic" 
                                        value={ this.context.displayComponents[this.props.messageIndex]["messageAreaConditionalLogic"] }
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.messageIndex]["messageAreaConditionalLogic"] = event.target.checked;  
                                                            console.log("Display Components", this.context.displayComponents);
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
                                                id="messageareawrapperattributeswidth" 
                                                name="messageareawrapperattributeswidth" 
                                                value={ this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesWidth"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesWidth"] =event.target.value; 
                                                                    this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesId"]}
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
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
                                                value={ this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesClass"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesClass"] = event.target.value; 
                                                                    this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesId"]}
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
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
                                                value={ this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesId"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesId"] =event.target.value; 
                                                                    this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.messageIndex]["messageAreaWrapperAttributesId"]}
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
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
                }>
                    <label className="nopadding" for="message"><i className="fa fa-commenting float-left ml-3 mr-3" aria-hidden="true"></i>Message: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]["messageLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]["messageLabel"] : ""}</label><br></br>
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
                                            this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].messageLabel, this.props.groupFieldIndex);
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupMessageIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                            var setlabelname = false;
                                var alterlabel;
                                var labelmessage = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].messageLabel;
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].messageLabel !== undefined){
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].messageLabel.indexOf('copy') != -1){
                                        setlabelname = true;
                                        alterlabel = labelmessage.replace(labelmessage.slice(labelmessage.indexOf('copy'),labelmessage.length),'');
                                    }
                                    else{
                                        setlabelname = false;
                                    }
                                }
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupMessageIndex + 1, 0, {"field_name": "message",
                                            "field_index" : `message${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]+1}-${this.makeid(5)}`,
                                            "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].cloneIndex + 1 ,
                                            "flagclone" : true,
                                            "messageLabel" : setlabelname ? 
                                                alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].cloneIndex
                                            : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].messageLabel+'copy'+
                                             this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].cloneIndex,
                                            "messageArea" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].messageArea,
                                            "messageNewLines" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].messageNewLines,
                                            "messageAreaEscapeHtml" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].messageAreaEscapeHtml,
                                            }); 
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex].cloneIndex++ ;
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    :
                    ""}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {(this.state.showSmartView) ?
                <div className="container justify-content-md-center bg-light mt-2 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="messagelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="messagelabel" 
                                placeholder="Field Label"
                                name="messagelabel" 
                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]["messageLabel"] }
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]["messageLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="messagearea" className="col-md-4 text-left ml-3 my-auto">Message</label>
                            <textarea 
                                className="form-control col-md-8"
                                id="messagearea" 
                                name="messagearea" rows="4" cols="25"
                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]["messageArea"] }
                                onChange={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]["messageArea"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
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
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">New Lines</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                    className="text-align-left select"
                                    value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]["messageNewLines"] }
                                    options={this.optionsNewLine} 
                                    onChange={(value) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]["messageNewLines"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                    >
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="messageescapehtml">Escape HTML</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="messageareaescapehtml">
                                    <input 
                                        type="checkbox" 
                                        id="messageareaescapehtml" 
                                        name="messageareaescapehtml" 
                                        checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]["messageAreaEscapeHtml"] }
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupMessageIndex]["messageAreaEscapeHtml"] = event.target.checked;  
                                                            console.log("Display Components", this.context.displayComponents);
                                                            if(event.target.checked) { 
                                                                this.setState({toggleDisplay: "Yes"});
                                                            } 
                                                            else {
                                                                this.setState({toggleDisplay: "No"}); 
                                                            }
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                                    </label>
                                </div>
                            </div>
                            </div>
                    </div>
                </div>
                : "" } 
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
                }>
                    <label className="nopadding" for="message"><i className="fa fa-commenting float-left ml-3 mr-3" aria-hidden="true"></i>Message: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["messageLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["messageLabel"] : ""}</label><br></br>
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
                                            this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex].messageLabel, this.props.repeaterFieldIndex);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterMessageIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterMessageIndex, 0, {"field_name": "message"}); 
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
                <div className="container justify-content-md-center bg-light mt-2 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="messagelabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="messagelabel" 
                                placeholder="Field Label"
                                name="messagelabel" 
                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["messageLabel"] }
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["messageLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="messagearea" className="col-md-4 text-left ml-3 my-auto">Message</label>
                            <textarea 
                                className="form-control col-md-8"
                                id="messagearea" 
                                name="messagearea" rows="4" cols="25"
                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["messageArea"] }
                                onChange={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["messageArea"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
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
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">New Lines</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                    className="text-align-left select"
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["messageNewLines"] }
                                    options={this.optionsNewLine} 
                                    onChange={(value) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["messageNewLines"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                    >
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="messageescapehtml">Escape HTML</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="messageareaescapehtml">
                                    <input 
                                        type="checkbox" 
                                        id="messageareaescapehtml" 
                                        name="messageareaescapehtml" 
                                        checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["messageAreaEscapeHtml"] }
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterMessageIndex]["messageAreaEscapeHtml"] = event.target.checked;  
                                                            console.log("Display Components", this.context.displayComponents);
                                                            if(event.target.checked) { 
                                                                this.setState({toggleDisplay: "Yes"});
                                                            } 
                                                            else {
                                                                this.setState({toggleDisplay: "No"}); 
                                                            }
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                                    </label>
                                </div>
                            </div>
                            </div>
                    </div>
                </div>
                : "" } 
            </div> 
            : ""
        );
    }
}