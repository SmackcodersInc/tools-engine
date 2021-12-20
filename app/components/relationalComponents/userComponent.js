import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';
import axios from 'axios';

export default class UserComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
        this.state = {
            showUserComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "No",
            conditionalLogic: "No",
            showCloseField: false,
            deletedCustomFieldStatus: false,
        },
        this.optionsUserRole = [
            {
                options: [                
                    { label: "Administrator", value: "Administrator" },
                    { label: "Author", value: "Author" },
                    { label: "Editor", value: "Editor" },
                    { label: "Contributor", value: "Contributor" },
                    { label: "Subscriber", value: "Subscriber" },
                    { label: "Customer", value: "Customer" },
                    { label: "Shop manager", value: "Shop manager" },
                ]
            },
        ];
    }

    componentDidMount(){
        if(this.context.displayComponents[this.props.userIndex] !== undefined) { 
            if(this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"] == undefined){
                this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"] = true; 
                this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"] = false; 
                this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"] = false;
                this.context.displayComponents[this.props.userIndex]["userRadioButtonReturnFormat"]=[
                    {"userarray": this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]},
                    {"userobject": this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"]},
                    {"userid": this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"]},
                ];  
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserObject"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserId"] = false;
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userRadioButtonReturnFormat"]=[
                    {"userarray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"]},
                    {"userobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserObject"]},
                    {"userid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserId"]},
                ];  
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }  
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserObject"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserId"] = false;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userRadioButtonReturnFormat"]=[
                    {"userarray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"]},
                    {"userobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserObject"]},
                    {"userid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserId"]},
                ];  
                this.context.setDisplayComponents(this.context.displayComponents);
            }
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
            (this.context.displayComponents[this.props.userIndex] !== undefined)  ?  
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
                        {/* <label className="nopadding" for="user"> <i className="fa fa-user-circle float-left ml-3 mr-3" aria-hidden="true"></i> User</label><br></br> */}
                        <label className="nopadding" for="user"> <i className="fa fa-user-circle float-left ml-3 mr-3" aria-hidden="true"></i> User : {(this.context.displayComponents[this.props.userIndex]["userLabel"] !== undefined) ? this.context.displayComponents[this.props.userIndex]["userLabel"] : "" }</label><br></br>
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
                                                    this.deleteCustomFields(this.context.displayComponents[this.props.userIndex].field_index, this.context.displayComponents[this.props.userIndex].userName);
                                                    this.context.displayComponents.splice(this.props.userIndex, 1); 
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
                                                    (this.state.showUserComponentFields) ? 
                                                        this.setState({showUserComponentFields: false}) : 
                                                        this.setState({showUserComponentFields: true})
                                                }
                                    } 
                        ></i> */}
                        {(this.context.displayComponents[this.props.userIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeluser = this.context.displayComponents[this.props.userIndex].userLabel;
                                                if(this.context.displayComponents[this.props.userIndex].usertLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.userIndex].userLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeluser.replace(labeluser.slice(labeluser.indexOf('copy'),labeluser.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.userIndex + 1, 0, {"field_name": "user",
                                                "field_index" : `user${this.props.userIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.userIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "userLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.userIndex].cloneIndex
                                                : this.context.displayComponents[this.props.userIndex].userLabel+'copy'+ this.context.displayComponents[this.props.userIndex].cloneIndex,
                                                "userName" : this.context.displayComponents[this.props.userIndex].userName,
                                                "userInstructions": this.context.displayComponents[this.props.userIndex].userInstructions,
                                                "userRequired" : this.context.displayComponents[this.props.userIndex].userRequired,
                                                "userAreaNewLines" : this.context.displayComponents[this.props.userIndex].userAreaNewLines,
                                                "userAllowNull" : this.context.displayComponents[this.props.userIndex].userAllowNull,
                                                "userSelectMultipleValues" : this.context.displayComponents[this.props.userIndex].userSelectMultipleValues,
                                                "userRadioButtonReturnFormat": this.context.displayComponents[this.props.userIndex].userRadioButtonReturnFormat,
                                                "radiobuttonUserArray": this.context.displayComponents[this.props.userIndex].radiobuttonUserArray,
                                                "radiobuttonUserObject": this.context.displayComponents[this.props.userIndex].radiobuttonUserObject,
                                                "radiobuttonUserId": this.context.displayComponents[this.props.userIndex].radiobuttonUserId

                                            }); 
                                            this.context.displayComponents[this.props.userIndex].cloneIndex++ ;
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
                        id="user" 
                        name="user" 
                        style={{display: (this.state.showUserComponentFields) ? "none" : "block"}} 
                    />
                    
                    {(this.state.showUserComponentFields) ? */}
                    {(this.state.showSmartView) ?
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="userlabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="userlabel" 
                                    name="userlabel" 
                                    value={this.context.displayComponents[this.props.userIndex]["userLabel"]}
                                    onChange={(event) => {
                                                        this.context.displayComponents[this.props.userIndex]["userLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="username">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="username" 
                                    name="username" 
                                    value={this.context.displayComponents[this.props.userIndex]["userName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.userIndex]["userName"]);
                                        if(this.context.displayComponents[this.props.userIndex]["userName"] === "" || this.context.displayComponents[this.props.userIndex]["userName"] === undefined) {
                                            this.context.displayComponents[this.props.userIndex]["userName"] = this.context.displayComponents[this.props.userIndex]["userLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.userIndex]["userName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="userrequired">Mandatory</label>
                                <input 
                                    className="ml-1 mt-1" 
                                    type="checkbox" 
                                    id="userrequired" 
                                    name="userrequired" 
                                    checked={this.context.displayComponents[this.props.userIndex]["userRequired"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.userIndex]["userRequired"] = event.target.value; 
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
                                    <label for="userinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="userinstructions" 
                                        name="userinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.userIndex]["userInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.userIndex]["userInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Filter by Role</label>
                                    <div className="col-md-8 nopadding">
                                        <Select 
                                        className="text-align-left select"
                                        value={this.context.displayComponents[this.props.userIndex]["userAreaNewLines"]}
                                        options={this.optionsUserRole} 
                                        isMulti = {true}
                                        onChange={(value) => { 
                                                                this.context.displayComponents[this.props.userIndex]["userAreaNewLines"] = value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                        >
                                        </Select>
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className ="switch">
                                        <input 
                                            type="checkbox"
                                            checked={this.context.displayComponents[this.props.userIndex]["userAllowNull"]} 
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.userIndex]["userAllowNull"] = event.target.checked; 
                                                                if(event.target.checked){
                                                                    this.setState({conditionalLogic: "Yes"}); 
                                                                }else{
                                                                    this.setState({conditionalLogic: "No"}); 
                                                                }
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "Yes") ? "left" : "",paddingLeft: (this.state.conditionalLogic == "Yes") ? "4px" : "35px"}}>{this.state.conditionalLogic}</span>
                                        </label>
                                    </div>
                                </div> 
                                 <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Select Multiple Values</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className ="switch">
                                        <input 
                                            type="checkbox" 
                                            checked={this.context.displayComponents[this.props.userIndex]["userSelectMultipleValues"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.userIndex]["userSelectMultipleValues"] = event.target.checked; 
                                                                if(event.target.checked){   
                                                                    this.setState({toggleDisplay: "Yes"}); 
                                                                }else{
                                                                    this.setState({toggleDisplay: "No"}); 
                                                                }
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.toggleDisplay == "Yes") ? "left" : "",paddingLeft: (this.state.toggleDisplay == "Yes") ? "4px" : "35px"}}>{this.state.toggleDisplay}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                    
                                    <input 
                                        type="radio" 
                                        className="mx-auto my-auto" 
                                        id="valuereturnvalue" 
                                        value="valuereturnvalue"
                                        //checked={this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]} 
                                        checked={(this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"] == undefined) ? true : this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked){
                                                                    this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"] = false; 
                                                                    this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"] = false;
                                                                    this.context.displayComponents[this.props.userIndex]["userRadioButtonReturnFormat"]=[
                                                                        {"userarray": this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]},
                                                                        {"userobject": this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"]},
                                                                        {"userid": this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"]},
                                                                    ];  
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    />
                                    <label className="mx-auto my-auto" for="valuereturnvalue">User Array</label>
                                    
                                    <input 
                                        type="radio" 
                                        className="mx-auto my-auto" 
                                        id="labelreturnvalue" 
                                        value="labelreturnvalue"
                                        checked={this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"]}
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"] = false; 
                                                                    this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"] = false; 
                                                                    this.context.displayComponents[this.props.userIndex]["userRadioButtonReturnFormat"]=[
                                                                        {"userarray": this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]},
                                                                        {"userobject": this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"]},
                                                                        {"userid": this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"]},
                                                                    ]; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                } 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                    <label className="mx-auto my-auto" for="labelreturnvalue">User Object</label>
                                
                                    <input 
                                        type="radio" 
                                        className="mx-auto my-auto" 
                                        id="botharrayreturnvalue" 
                                        value="botharrayreturnvalue"
                                        checked={this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"]} 
                                        onClick={(event) => { 
                                                                if(event.target.checked){
                                                                    this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"] = false; 
                                                                    this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"] = false; 
                                                                    this.context.displayComponents[this.props.userIndex]["userRadioButtonReturnFormat"]=[
                                                                        {"userarray": this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]},
                                                                        {"userobject": this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"]},
                                                                        {"userid": this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"]},
                                                                    ]; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                    <label className="mx-auto my-auto" for="botharrayreturnvalue">User Id</label>
                                
                                </div>
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="userareaconditional">Conditional Logic</label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch" for="userareaconditionallogic">
                                        <input 
                                            type="checkbox" 
                                            id="userareaconditionallogic" 
                                            name="userareaconditionallogic" 
                                            value={this.context.displayComponents[this.props.userIndex]["userAreaConditionalLogic"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.userIndex]["userAreaConditionalLogic"] = event.target.checked;  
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
                                                    id="userareawrapperattributeswidth" 
                                                    name="userareawrapperattributeswidth" 
                                                    value={this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesWidth"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesWidth"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesId"]}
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
                                                    id="userareawrapperattributesclass" 
                                                    name="userareawrapperattributesclass" 
                                                    value={this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesClass"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesClass"] = event.target.value; 
                                                                        this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesId"]}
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
                                                    id="userareawrapperattributesid" 
                                                    name="userareawrapperattributesid" 
                                                    value={this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesId"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesId"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesId"]}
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
                                                        (this.state.showUserComponentFields) ? 
                                                            this.setState({showUserComponentFields: false}) : 
                                                            this.setState({showUserComponentFields: true}); 
                                                    }
                                            } 
                                >
                                    Close Field
                                </button> */}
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
                    {/* <label className="nopadding" for="user"> <i className="fa fa-user-circle float-left ml-3 mr-3" aria-hidden="true"></i> User</label><br></br> */}
                    <label className="nopadding" for="user"> <i className="fa fa-user-circle float-left ml-3 mr-3" aria-hidden="true"></i> User : {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userLabel"] : "" }</label><br></br>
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
                                                this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userName, this.props.groupFieldIndex);
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupUserIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                                var alterlabel;
                                var labeluser = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userLabel;
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userLabel !== undefined){
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userLabel.indexOf('copy') != -1){
                                        setlabelname = true;
                                        alterlabel = labeluser.replace(labeluser.slice(labeluser.indexOf('copy'),labeluser.length),'');
                                    }
                                    else{
                                        setlabelname = false;
                                    }
                                }
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupUserIndex + 1, 0, {"field_name": "user",
                                                "field_index" : `user${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "userLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userLabel+'copy'+
                                                 this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].cloneIndex,
                                                "userName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userName,
                                                "userInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userInstructions,
                                                "userAreaNewLines" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userAreaNewLines,
                                                "userAllowNull" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userAllowNull,
                                                "userSelectMultipleValues" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userSelectMultipleValues,
                                                "userRadioButtonReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].userRadioButtonReturnFormat,
                                                "radiobuttonUserId" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].radiobuttonUserId,
                                                "radiobuttonUserObject" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].radiobuttonUserObject,
                                                "radiobuttonUserArray" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].radiobuttonUserArray,}); 
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex].cloneIndex++ ;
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
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="userlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="userlabel" 
                                name="userlabel" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userLabel"]}
                                onChange={(event) => {
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userLabel"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="username">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="username" 
                                name="username" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="userrequired">Mandatory</label>
                            <input 
                                className="ml-1 mt-1" 
                                type="checkbox" 
                                id="userrequired" 
                                name="userrequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userRequired"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userRequired"] = event.target.value; 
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
                                <label for="userinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="userinstructions" 
                                    name="userinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Filter by Role</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                    className="text-align-left select"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userAreaNewLines"]}
                                    options={this.optionsUserRole} 
                                    isMulti = {true}
                                    onChange={(value) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userAreaNewLines"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                    >
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className ="switch">
                                        <input 
                                            type="checkbox"
                                            checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userAllowNull"]} 
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userAllowNull"] = event.target.checked; 
                                                                if(event.target.checked){
                                                                    this.setState({conditionalLogic: "Yes"}); 
                                                                }else{
                                                                    this.setState({conditionalLogic: "No"}); 
                                                                }
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "Yes") ? "left" : "",paddingLeft: (this.state.conditionalLogic == "Yes") ? "4px" : "35px"}}>{this.state.conditionalLogic}</span>
                                        </label>
                                    </div>
                                </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Select Multiple Values</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className ="switch">
                                        <input 
                                            type="checkbox" 
                                            checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userSelectMultipleValues"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userSelectMultipleValues"] = event.target.checked; 
                                                                if(event.target.checked){   
                                                                    this.setState({toggleDisplay: "Yes"}); 
                                                                }else{
                                                                    this.setState({toggleDisplay: "No"}); 
                                                                }
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.toggleDisplay == "Yes") ? "left" : "",paddingLeft: (this.state.toggleDisplay == "Yes") ? "4px" : "35px"}}>{this.state.toggleDisplay}</span>
                                        </label>
                                    </div>
                                </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto" 
                                    id="valuereturnvalue" 
                                    value="valuereturnvalue"
                                    //checked={this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]} 
                                    checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"] } 
                                    onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserObject"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserId"] = false;
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userRadioButtonReturnFormat"]=[
                                                                    {"userarray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"]},
                                                                    {"userobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserObject"]},
                                                                    {"userid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserId"]},
                                                                ];  
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                />
                                <label className="mx-auto my-auto" for="valuereturnvalue">User Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto" 
                                    id="labelreturnvalue" 
                                    value="labelreturnvalue"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserObject"]}
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserObject"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserId"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userRadioButtonReturnFormat"]=[
                                                                    {"userarray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"]},
                                                                    {"userobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserObject"]},
                                                                    {"userid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserId"]},
                                                                ]; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            } 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="labelreturnvalue">User Object</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto" 
                                    id="botharrayreturnvalue" 
                                    value="botharrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserId"]} 
                                    onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserId"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserObject"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["userRadioButtonReturnFormat"]=[
                                                                    {"userarray": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserArray"]},
                                                                    {"userobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserObject"]},
                                                                    {"userid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupUserIndex]["radiobuttonUserId"]},
                                                                ]; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="botharrayreturnvalue">User Id</label>
                            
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
                    {/* <label className="nopadding" for="user"> <i className="fa fa-user-circle float-left ml-3 mr-3" aria-hidden="true"></i> User</label><br></br> */}
                    <label className="nopadding" for="user"> <i className="fa fa-user-circle float-left ml-3 mr-3" aria-hidden="true"></i> User : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userLabel"] : "" }</label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex].userName, this.props.repeaterFieldIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterUserIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterUserIndex, 0, {"field_name": "user"}); 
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="userlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="userlabel" 
                                name="userlabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userLabel"]}
                                onChange={(event) => {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userLabel"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="username">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="username" 
                                name="username" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="userrequired">Mandatory</label>
                            <input 
                                className="ml-1 mt-1" 
                                type="checkbox" 
                                id="userrequired" 
                                name="userrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userRequired"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userRequired"] = event.target.value; 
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
                                <label for="userinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="userinstructions" 
                                    name="userinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Filter by Role</label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                    className="text-align-left select"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userAreaNewLines"]}
                                    options={this.optionsUserRole} 
                                    isMulti = {true}
                                    onChange={(value) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userAreaNewLines"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                    >
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className ="switch">
                                        <input 
                                            type="checkbox"
                                            checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userAllowNull"]} 
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userAllowNull"] = event.target.checked; 
                                                                if(event.target.checked){
                                                                    this.setState({conditionalLogic: "Yes"}); 
                                                                }else{
                                                                    this.setState({conditionalLogic: "No"}); 
                                                                }
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "Yes") ? "left" : "",paddingLeft: (this.state.conditionalLogic == "Yes") ? "4px" : "35px"}}>{this.state.conditionalLogic}</span>
                                        </label>
                                    </div>
                                </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Select Multiple Values</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className ="switch">
                                        <input 
                                            type="checkbox" 
                                            checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userSelectMultipleValues"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userSelectMultipleValues"] = event.target.checked; 
                                                                if(event.target.checked){   
                                                                    this.setState({toggleDisplay: "Yes"}); 
                                                                }else{
                                                                    this.setState({toggleDisplay: "No"}); 
                                                                }
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.toggleDisplay == "Yes") ? "left" : "",paddingLeft: (this.state.toggleDisplay == "Yes") ? "4px" : "35px"}}>{this.state.toggleDisplay}</span>
                                        </label>
                                    </div>
                                </div> 
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto" 
                                    id="valuereturnvalue" 
                                    value="valuereturnvalue"
                                    //checked={this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]} 
                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"] } 
                                    onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserObject"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserId"] = false;
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userRadioButtonReturnFormat"]=[
                                                                    {"userarray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"]},
                                                                    {"userobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserObject"]},
                                                                    {"userid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserId"]},
                                                                ];  
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                />
                                <label className="mx-auto my-auto" for="valuereturnvalue">User Array</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto" 
                                    id="labelreturnvalue" 
                                    value="labelreturnvalue"
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserObject"]}
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserObject"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserId"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userRadioButtonReturnFormat"]=[
                                                                    {"userarray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"]},
                                                                    {"userobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserObject"]},
                                                                    {"userid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserId"]},
                                                                ]; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            } 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="labelreturnvalue">User Object</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto" 
                                    id="botharrayreturnvalue" 
                                    value="botharrayreturnvalue"
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserId"]} 
                                    onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserId"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserObject"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["userRadioButtonReturnFormat"]=[
                                                                    {"userarray": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserArray"]},
                                                                    {"userobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserObject"]},
                                                                    {"userid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterUserIndex]["radiobuttonUserId"]},
                                                                ]; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="botharrayreturnvalue">User Id</label>
                            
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
