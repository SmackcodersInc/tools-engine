import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';
import axios from 'axios';

export default class PostObjectComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showPostObjectComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            showCloseField: false,
            allowNullPostObject: "No",
            selectMultipleValues: "No",
            conditionalLogic: "No",
            deletedCustomFieldStatus: false,
        }
        this.optionsFilterByPostTypePostObject = [];
        this.optionsFilterByTaxonomyPostObject = [];
    }

    componentDidMount () {
        this.getPostTypes();
        this.getTaxonomyTypes();

        if(this.context.displayComponents[this.props.postObjectIndex] !== undefined) { 
            if(this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"] == undefined){
                this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"] = true; 
                this.context.displayComponents[this.props.postObjectIndex]["postObjectPostId"] = false; 
                this.context.displayComponents[this.props.postObjectIndex]["postObjectReturnFormat"] =  [   
                    {"postobject": this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"]},
                    {"postid": this.context.displayComponents[this.props.postObjectIndex]["postObjectPostId"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostObject"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostObject"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostId"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectReturnFormat"] =  [   
                    {"postobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostObject"]},
                    {"postid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostId"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostObject"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostObject"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostId"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectReturnFormat"] =  [   
                    {"postobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostObject"]},
                    {"postid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostId"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
    }

    async getPostTypes() {
        var formData = new FormData();  
        formData.set('action', 'getPostTypeRule');     
    
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                var options = {};
                var optionsKey = "options";
                var postTypeArray = [];
                options[optionsKey] = response.data;
                postTypeArray.push(options);
                this.optionsFilterByPostTypePostObject = postTypeArray;              
            }
        }        
        catch (e) {
            console.log(e)
        }
    } 

    async getTaxonomyTypes() {    
        var formData = new FormData();  
        formData.set('action', 'getPostTaxonomy');     
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                var postTaxonomyArray = [];
                // var options = {};
                // var optionsKey = "options"; 
                // console.log("Response Taxonomy", response.data);              
                // options[optionsKey] = response.data;
                // postTaxonomyArray=response.data);
                this.optionsFilterByTaxonomyPostObject = response.data;
            }
        }        
        catch (e) {
            console.log(e)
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

    render() {
        return(
            (this.context.displayComponents[this.props.postObjectIndex] !== undefined)  ?  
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
                        {/* <label className="nopadding" for="postobject"><i className="fa fa-modx float-left ml-3 mr-3" aria-hidden="true"></i> Post Object</label><br></br> */}
                        <label className="nopadding" for="postobject"><i className="fa fa-modx float-left ml-3 mr-3" aria-hidden="true"></i> Post Object : {(this.context.displayComponents[this.props.postObjectIndex]["postObjectLabel"] !== undefined) ? this.context.displayComponents[this.props.postObjectIndex]["postObjectLabel"] : "" }</label><br></br>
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
                                                    this.deleteCustomFields(this.context.displayComponents[this.props.postObjectIndex].field_index, this.context.displayComponents[this.props.postObjectIndex].postObjectName);
                                                    this.context.displayComponents.splice(this.props.postObjectIndex, 1); 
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
                                                (this.state.showPostObjectComponentFields) ? 
                                                    this.setState({showPostObjectComponentFields: false}) : 
                                                    this.setState({showPostObjectComponentFields: true})
                                            }
                                    } 
                        ></i> */}
                        {(this.context.displayComponents[this.props.postObjectIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelpostobject = this.context.displayComponents[this.props.postObjectIndex].postObjectLabel;
                                                if(this.context.displayComponents[this.props.postObjectIndex].postObjecttLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.postObjectIndex].postObjectLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelpostobject.replace(labelpostobject.slice(labelpostobject.indexOf('copy'),labelpostobject.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.postObjectIndex + 1, 0, {"field_name": "postobject",
                                                "field_index" : `postobject${this.props.postObjectIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.postObjectIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "postObjectLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.postObjectIndex].cloneIndex
                                                : this.context.displayComponents[this.props.postObjectIndex].postObjectLabel+'copy'+ this.context.displayComponents[this.props.postObjectIndex].cloneIndex,
                                                "postObjectName" : this.context.displayComponents[this.props.postObjectIndex].postObjectName,
                                                "postObjectInstructions": this.context.displayComponents[this.props.postObjectIndex].postObjectInstructions,
                                                "postObjectRequired" : this.context.displayComponents[this.props.postObjectIndex].postObjectRequired,
                                                "postObjectAllowNull" : this.context.displayComponents[this.props.postObjectIndex].postObjectAllowNull,
                                                "postObjectSelectMultipleValues": this.context.displayComponents[this.props.postObjectIndex].postObjectSelectMultipleValues,
                                                "postObjectReturnFormat": this.context.displayComponents[this.props.postObjectIndex].postObjectReturnFormat,
                                                "postObjectPostObject": this.context.displayComponents[this.props.postObjectIndex].postObjectPostObject,
                                                "postObjectPostId": this.context.displayComponents[this.props.postObjectIndex].postObjectPostId,
                                                "postObjectFilterByPostType": this.context.displayComponents[this.props.postObjectIndex].postObjectFilterByPostType,
                                                "postObjectFilterByTaxonomy": this.context.displayComponents[this.props.postObjectIndex].postObjectFilterByTaxonomy
                                            }); 
                                            this.context.displayComponents[this.props.postObjectIndex].cloneIndex++ ;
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
                        type="text" 
                        className="form-control" 
                        id="postobject" 
                        name="postobject" 
                        style={{display: (this.state.showPostObjectComponentFields) ? "none" : "block"}} 
                    />
                    
                    {(this.state.showPostObjectComponentFields) ? */}
                    {(this.state.showSmartView) ?
                    <div className="container justify-content-md-center bg-light mt-2 pt-3">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="postobjectlabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="postobjectlabel" 
                                    name="postobjectlabel" 
                                    value={this.context.displayComponents[this.props.postObjectIndex]["postObjectLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.postObjectIndex]["postObjectLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="postobjectname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="postobjectname" 
                                    name="postobjectname" 
                                    value={this.context.displayComponents[this.props.postObjectIndex]["postObjectName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.postObjectIndex]["postObjectName"]);
                                        if(this.context.displayComponents[this.props.postObjectIndex]["postObjectName"] === "" || this.context.displayComponents[this.props.postObjectIndex]["postObjectName"] === undefined) {
                                            this.context.displayComponents[this.props.postObjectIndex]["postObjectName"] = this.context.displayComponents[this.props.postObjectIndex]["postObjectLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                        this.context.displayComponents[this.props.postObjectIndex]["postObjectName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="postobjectrequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="postobjectrequired" 
                                    name="postobjectrequired" 
                                    checked={this.context.displayComponents[this.props.postObjectIndex]["postObjectRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.postObjectIndex]["postObjectRequired"] = event.target.checked; 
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
                                    <label for="postobjectinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="postobjectinstructions" 
                                        name="postobjectinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.postObjectIndex]["postObjectInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.postObjectIndex]["postObjectInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Filter by Post Type</label>
                                    <div className="col-md-8 nopadding">
                                        <Select 
                                            className="text-align-left select"
                                            closeMenuOnSelect={false}
                                            placeholder="All post types"
                                            // defaultValue={this.optionsFilterByPostType.options[0]}
                                            isMulti
                                            options={this.optionsFilterByPostTypePostObject}
                                            value={this.context.displayComponents[this.props.postObjectIndex]["postObjectFilterByPostType"]}
                                            onChange={(options) => { 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectFilterByPostType"] = options; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    }
                                        />
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Filter by Taxonomy</label>
                                    <div className="col-md-8 nopadding">
                                        <Select 
                                            className="text-align-left select"
                                            closeMenuOnSelect={false}
                                            placeholder="All taxonomies"
                                            // defaultValue={this.optionsFilterByPostType.options[0]}
                                            isMulti
                                            options={this.optionsFilterByTaxonomyPostObject}
                                            value={this.context.displayComponents[this.props.postObjectIndex]["postObjectFilterByTaxonomy"]}
                                            onChange={(options) => {
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectFilterByTaxonomy"] = options; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    }
                                        />
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                checked={this.context.displayComponents[this.props.postObjectIndex]["postObjectAllowNull"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectAllowNull"] = event.target.checked; 
                                                                    if(event.target.checked){
                                                                        this.setState({allowNullPostObject: "Yes"}); 
                                                                    } 
                                                                    else {
                                                                        this.setState({allowNullPostObject: "No"}); 
                                                                    } 
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNullPostObject == "Yes") ? "left" : "",paddingLeft: (this.state.allowNullPostObject == "Yes") ? "4px" : "35px"}}>{this.state.allowNullPostObject}</span>
                                        </label>
                                    </div>
                                </div>
                                 <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Select multiple values?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                checked={this.context.displayComponents[this.props.postObjectIndex]["postObjectSelectMultipleValues"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectSelectMultipleValues"] = event.target.checked; 
                                                                    if(event.target.checked){
                                                                        this.setState({selectMultipleValues: "Yes"}); 
                                                                    } 
                                                                    else {
                                                                        this.setState({selectMultipleValues: "No"}); 
                                                                    } 
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "Yes") ? "left" : "",paddingLeft: (this.state.selectMultipleValues == "Yes") ? "4px" : "35px"}}>{this.state.selectMultipleValues}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto"
                                        id="postobjectpostobject" 
                                        value="postobjectpostobject"
                                        //checked={this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"]} 
                                        checked={(this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"] == undefined) ? true : this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectPostId"] = false; 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectReturnFormat"] =  [   
                                                                        {"postobject": this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"]},
                                                                        {"postid": this.context.displayComponents[this.props.postObjectIndex]["postObjectPostId"]},
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                } 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="postobjectpostobject">Post Object</label>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto ml-2"
                                        id="postobjectpostid" 
                                        value="postobjectpostid"
                                        checked={this.context.displayComponents[this.props.postObjectIndex]["postObjectPostId"]} 
                                        onClick={(event) => { 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectPostId"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"] = false; 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectReturnFormat"] =  [   
                                                                        {"postobject": this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"]},
                                                                        {"postid": this.context.displayComponents[this.props.postObjectIndex]["postObjectPostId"]},
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="postobjectpostid">Post ID</label>
                                </div>
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Conditional Logic</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                value={this.context.displayComponents[this.props.postObjectIndex]["postObjectConditionalLogic"]}
                                                onClick={(event)=>{ 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectConditionalLogic"] = event.target.checked; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    if(event.target.checked) { 
                                                                        this.setState({conditionalLogic: "yes"}); 
                                                                    } 
                                                                    else { 
                                                                        this.setState({conditionalLogic: "no"}); 
                                                                    }
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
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
                                                id="postobjectareawrapperattributeswidth" 
                                                name="postobjectareawrapperattributeswidth" 
                                                value={this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesWidth"] =event.target.value;
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesId"]}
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
                                                id="postobjectareawrapperattributesclass" 
                                                name="postobjectareawrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesClass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesClass"] = event.target.value; 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesId"]}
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
                                                id="postobjectareawrapperattributesid" 
                                                name="postobjectareawrapperattributesid" 
                                                value={this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesId"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesId"] =event.target.value; 
                                                                    this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.postObjectIndex]["postObjectAreaWrapperAttributesId"]}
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
                                                        (this.state.showPostObjectComponentFields) ? 
                                                            this.setState({showPostObjectComponentFields: false}) : 
                                                            this.setState({showPostObjectComponentFields: true}); 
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
                        {/* <label className="nopadding" for="postobject"><i className="fa fa-modx float-left ml-3 mr-3" aria-hidden="true"></i> Post Object</label><br></br> */}
                        <label className="nopadding" for="postobject"><i className="fa fa-modx float-left ml-3 mr-3" aria-hidden="true"></i> Post Object : {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectLabel"] : "" }</label><br></br>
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
                                                    this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectName, this.props.groupFieldIndex);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupPostObjectIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        ></i>
                        {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].flagclone === false)  ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                var setlabelname = false;
                            var alterlabel;
                            var labelpostObject = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectLabel.indexOf('copy') != -1){
                                    setlabelname = true;
                                    alterlabel = labelpostObject.replace(labelpostObject.slice(labelpostObject.indexOf('copy'),labelpostObject.length),'');
                                }
                                else{
                                    setlabelname = false;
                                }
                            }
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupPostObjectIndex + 1, 0, {"field_name": "postobject",
                                                "field_index" : `postobject${this.props.PostObjectIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "postObjectLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectLabel+'copy'+
                                                 this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].cloneIndex,
                                                "postObjectName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectName,
                                                "postObjectInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectInstructions,
                                                "postObjectFilterByPostType" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectFilterByPostType,
                                                "postObjectFilterByTaxonomy" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectFilterByTaxonomy,
                                                "postObjectSelectMultipleValues" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectSelectMultipleValues,
                                                "postObjectReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectReturnFormat,
                                                "postObjectAllowNull" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectAllowNull,
                                                "postObjectPostId" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectPostId,
                                                "postObjectPostObject" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].postObjectPostObject,
                                            }); 
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex].cloneIndex++ ;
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
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="postobjectlabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="postobjectlabel" 
                                    name="postobjectlabel" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="postobjectname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="postobjectname" 
                                    name="postobjectname" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectName"]);
                                        if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectName"] === undefined) {
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="postobjectrequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="postobjectrequired" 
                                    name="postobjectrequired" 
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectRequired"] = event.target.checked; 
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
                                    <label for="postobjectinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="postobjectinstructions" 
                                        name="postobjectinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Filter by Post Type</label>
                                    <div className="col-md-8 nopadding">
                                        <Select 
                                            className="text-align-left select"
                                            closeMenuOnSelect={false}
                                            placeholder="All post types"
                                            // defaultValue={this.optionsFilterByPostType.options[0]}
                                            isMulti
                                            options={this.optionsFilterByPostTypePostObject}
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectFilterByPostType"]}
                                            onChange={(options) => { 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectFilterByPostType"] = options; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    }
                                        />
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Filter by Taxonomy</label>
                                    <div className="col-md-8 nopadding">
                                        <Select 
                                            className="text-align-left select"
                                            closeMenuOnSelect={false}
                                            placeholder="All taxonomies"
                                            // defaultValue={this.optionsFilterByPostType.options[0]}
                                            isMulti
                                            options={this.optionsFilterByTaxonomyPostObject}
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectFilterByTaxonomy"]}
                                            onChange={(options) => {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectFilterByTaxonomy"] = options; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                    }
                                        />
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectAllowNull"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectAllowNull"] = event.target.checked; 
                                                                    if(event.target.checked){
                                                                        this.setState({allowNullPostObject: "Yes"}); 
                                                                    } 
                                                                    else {
                                                                        this.setState({allowNullPostObject: "No"}); 
                                                                    } 
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNullPostObject == "Yes") ? "left" : "",paddingLeft: (this.state.allowNullPostObject == "Yes") ? "4px" : "35px"}}>{this.state.allowNullPostObject}</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Select multiple values?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectSelectMultipleValues"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectSelectMultipleValues"] = event.target.checked; 
                                                                    if(event.target.checked){
                                                                        this.setState({selectMultipleValues: "Yes"}); 
                                                                    } 
                                                                    else {
                                                                        this.setState({selectMultipleValues: "No"}); 
                                                                    } 
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "Yes") ? "left" : "",paddingLeft: (this.state.selectMultipleValues == "Yes") ? "4px" : "35px"}}>{this.state.selectMultipleValues}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto"
                                        id="postobjectpostobject" 
                                        value="postobjectpostobject"
                                        //checked={this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"]} 
                                        checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostObject"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostObject"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostObject"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostId"] = false; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectReturnFormat"] =  [   
                                                                        {"postobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostObject"]},
                                                                        {"postid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostId"]},
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                } 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="postobjectpostobject">Post Object</label>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto ml-2"
                                        id="postobjectpostid" 
                                        value="postobjectpostid"
                                        checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostId"]} 
                                        onClick={(event) => { 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostId"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostObject"] = false; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectReturnFormat"] =  [   
                                                                        {"postobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostObject"]},
                                                                        {"postid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupPostObjectIndex]["postObjectPostId"]},
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="postobjectpostid">Post ID</label>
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
                        {/* <label className="nopadding" for="postobject"><i className="fa fa-modx float-left ml-3 mr-3" aria-hidden="true"></i> Post Object</label><br></br> */}
                        <label className="nopadding" for="postobject"><i className="fa fa-modx float-left ml-3 mr-3" aria-hidden="true"></i> Post Object : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectLabel"] : "" }</label><br></br>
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
                                                    this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex].postObjectName, this.props.repeaterFieldIndex);
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterPostObjectIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        ></i>
                         {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["flagclone"] === false)
                        ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterPostObjectIndex, 0, {"field_name": "postobject"}); 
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
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="postobjectlabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="postobjectlabel" 
                                    name="postobjectlabel" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="postobjectname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="postobjectname" 
                                    name="postobjectname" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectName"]);
                                        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectName"] === undefined) {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="postobjectrequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="postobjectrequired" 
                                    name="postobjectrequired" 
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectRequired"] = event.target.checked; 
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
                                    <label for="postobjectinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="postobjectinstructions" 
                                        name="postobjectinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Filter by Post Type</label>
                                    <div className="col-md-8 nopadding">
                                        <Select 
                                            className="text-align-left select"
                                            closeMenuOnSelect={false}
                                            placeholder="All post types"
                                            // defaultValue={this.optionsFilterByPostType.options[0]}
                                            isMulti
                                            options={this.optionsFilterByPostTypePostObject}
                                            value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectFilterByPostType"]}
                                            onChange={(options) => { 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectFilterByPostType"] = options; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    }
                                        />
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Filter by Taxonomy</label>
                                    <div className="col-md-8 nopadding">
                                        <Select 
                                            className="text-align-left select"
                                            closeMenuOnSelect={false}
                                            placeholder="All taxonomies"
                                            // defaultValue={this.optionsFilterByPostType.options[0]}
                                            isMulti
                                            options={this.optionsFilterByTaxonomyPostObject}
                                            value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectFilterByTaxonomy"]}
                                            onChange={(options) => {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectFilterByTaxonomy"] = options; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    }
                                        />
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectAllowNull"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectAllowNull"] = event.target.checked; 
                                                                    if(event.target.checked){
                                                                        this.setState({allowNullPostObject: "Yes"}); 
                                                                    } 
                                                                    else {
                                                                        this.setState({allowNullPostObject: "No"}); 
                                                                    } 
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNullPostObject == "Yes") ? "left" : "",paddingLeft: (this.state.allowNullPostObject == "Yes") ? "4px" : "35px"}}>{this.state.allowNullPostObject}</span>
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Select multiple values?</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectSelectMultipleValues"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectSelectMultipleValues"] = event.target.checked; 
                                                                    if(event.target.checked){
                                                                        this.setState({selectMultipleValues: "Yes"}); 
                                                                    } 
                                                                    else {
                                                                        this.setState({selectMultipleValues: "No"}); 
                                                                    } 
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "Yes") ? "left" : "",paddingLeft: (this.state.selectMultipleValues == "Yes") ? "4px" : "35px"}}>{this.state.selectMultipleValues}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto"
                                        id="postobjectpostobject" 
                                        value="postobjectpostobject"
                                        //checked={this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"]} 
                                        checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostObject"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostObject"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostObject"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostId"] = false; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectReturnFormat"] =  [   
                                                                        {"postobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostObject"]},
                                                                        {"postid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostId"]},
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                } 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="postobjectpostobject">Post Object</label>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto ml-2"
                                        id="postobjectpostid" 
                                        value="postobjectpostid"
                                        checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostId"]} 
                                        onClick={(event) => { 
                                                                if(event.target.checked) {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostId"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostObject"] = false; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectReturnFormat"] =  [   
                                                                        {"postobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostObject"]},
                                                                        {"postid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterPostObjectIndex]["postObjectPostId"]},
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="postobjectpostid">Post ID</label>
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