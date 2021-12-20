import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';
import axios from 'axios';

export default class RelationshipComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRelationshipComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            showCloseField: false,
            conditionalLogic: "no",
            deletedCustomFieldStatus: false,
        }
        this.optionsFilterByPostTypeRelationship = [];
        this.optionsFilterByTaxonomyRelationship = [];
    }

    componentDidMount () {
        this.getPostTypes();
        this.getTaxonomyTypes();

        if(this.context.displayComponents[this.props.relationshipIndex] !== undefined) { 
            if(this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] == undefined){
                this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] = true; 
                this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"] = false; 
                this.context.displayComponents[this.props.relationshipIndex]["relationshipReturnFormat"] =  [ 
                    {"postobject": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]},  
                    {"postid": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]},
                ]  
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostObject"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostObject"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostId"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipReturnFormat"] =  [ 
                    {"postobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostObject"]},  
                    {"postid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostId"]},
                ]  
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostObject"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostObject"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostId"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipReturnFormat"] =  [ 
                    {"postobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostObject"]},  
                    {"postid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostId"]},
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
                this.optionsFilterByPostTypeRelationship = postTypeArray;                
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
                var options = {};
                var optionsKey = "options";                
                options[optionsKey] = response.data;
                postTaxonomyArray.push(options);
                this.optionsFilterByTaxonomyRelationship = response.data;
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
            (this.context.displayComponents[this.props.relationshipIndex] !== undefined)  ? 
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
                        {/* <label className="nopadding" for="relationship"> <i className="fa fa-handshake-o float-left ml-3 mr-3" aria-hidden="true"></i>Relationship</label><br></br> */}
                        <label className="nopadding" for="relationship"> <i className="fa fa-handshake-o float-left ml-3 mr-3" aria-hidden="true"></i><b>Relationship : {(this.context.displayComponents[this.props.relationshipIndex]["relationshipLabel"] !== undefined) ? this.context.displayComponents[this.props.relationshipIndex]["relationshipLabel"] : "" }</b></label><br></br>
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
                                                this.deleteCustomFields(this.context.displayComponents[this.props.relationshipIndex].field_index, this.context.displayComponents[this.props.relationshipIndex].relationshipName);
                                                this.context.displayComponents.splice(this.props.relationshipIndex, 1); 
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
                                                    (this.state.showRelationshipComponentFields) ? 
                                                        this.setState({showRelationshipComponentFields: false}) : 
                                                        this.setState({showRelationshipComponentFields: true})
                                                }
                                    } 
                        ></i> */}
                        {(this.context.displayComponents[this.props.relationshipIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelrelationship = this.context.displayComponents[this.props.relationshipIndex].relationshipLabel;
                                                if(this.context.displayComponents[this.props.relationshipIndex].relationshiptLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.relationshipIndex].relationshipLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelrelationship.replace(labelrelationship.slice(labelrelationship.indexOf('copy'),labelrelationship.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.relationshipIndex + 1, 0, {"field_name": "relationship",
                                                "field_index" : `relationship${this.props.relationshipIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.relationshipIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "relationshipLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.relationshipIndex].cloneIndex
                                                : this.context.displayComponents[this.props.relationshipIndex].relationshipLabel+'copy'+ this.context.displayComponents[this.props.relationshipIndex].cloneIndex,
                                                "relationshipName" : this.context.displayComponents[this.props.relationshipIndex].relationshipName,
                                                "relationshipInstructions": this.context.displayComponents[this.props.relationshipIndex].relationshipInstructions,
                                                "relationshipRequired" : this.context.displayComponents[this.props.relationshipIndex].relationshipRequired,
                                                "relationshipFilterByPostType" : this.context.displayComponents[this.props.relationshipIndex].relationshipFilterByPostType,
                                                "relationshipFilterByTaxonomy" : this.context.displayComponents[this.props.relationshipIndex].relationshipFilterByTaxonomy,
                                                "relationshipMinimumPosts" : this.context.displayComponents[this.props.relationshipIndex].relationshipMinimumPosts,
                                                "relationshipMaximumPosts": this.context.displayComponents[this.props.relationshipIndex].relationshipMaximumPosts,
                                                "relationshipReturnFormat": this.context.displayComponents[this.props.relationshipIndex].relationshipReturnFormat,
                                                "relationshipPostObject": this.context.displayComponents[this.props.relationshipIndex].relationshipPostObject,
                                                "relationshipPostId": this.context.displayComponents[this.props.relationshipIndex].relationshipPostId

                                            }); 
                                            this.context.displayComponents[this.props.relationshipIndex].cloneIndex++ ;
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
                        id="relationship" 
                        name="relationship" 
                        style={{display: (this.state.showRelationshipComponentFields) ? "none" : "block"}} 
                    />
                    
                    {(this.state.showRelationshipComponentFields) ? */}
                    {(this.state.showSmartView) ?
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="relationshiplabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="relationshiplabel" 
                                    name="relationshiplabel" 
                                    value={this.context.displayComponents[this.props.relationshipIndex]["relationshipLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.relationshipIndex]["relationshipLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="relationshipname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="relationshipname" 
                                    name="relationshipname" 
                                    value={this.context.displayComponents[this.props.relationshipIndex]["relationshipName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.relationshipIndex]["relationshipName"]);
                                        if(this.context.displayComponents[this.props.relationshipIndex]["relationshipName"] === "" || this.context.displayComponents[this.props.relationshipIndex]["relationshipName"] === undefined) {
                                            this.context.displayComponents[this.props.relationshipIndex]["relationshipName"] = this.context.displayComponents[this.props.relationshipIndex]["relationshipLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.relationshipIndex]["relationshipName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="relationshiprequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="ml-1 mt-2" 
                                    type="checkbox" 
                                    id="relationshiprequired" 
                                    name="relationshiprequired" 
                                    checked={this.context.displayComponents[this.props.relationshipIndex]["relationshipRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.relationshipIndex]["relationshipRequired"] = event.target.checked; 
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
                                    <label for="relationshipinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="relationshipinstructions" 
                                        name="relationshipinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.relationshipIndex]["relationshipInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.relationshipIndex]["relationshipInstructions"] = event.target.value; 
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
                                            options={this.optionsFilterByPostTypeRelationship}
                                            value={this.context.displayComponents[this.props.relationshipIndex]["relationshipFilterByPostType"]}
                                            onChange={(options) => { 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipFilterByPostType"] = options; 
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
                                        options={this.optionsFilterByTaxonomyRelationship}
                                        value={this.context.displayComponents[this.props.relationshipIndex]["relationshipFilterByTaxonomy"]}
                                        onChange={(options) => {
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipFilterByTaxonomy"] = options; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                        />
                                    </div>  
                                </div>
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Filters</label><br></br>
                                        <input 
                                            type="checkbox" 
                                            className="ml-1 mt-1" 
                                            id="relationshipsearch" 
                                            name="search" 
                                            value={this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"]}
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"] = event.target.checked; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    } else{ 
                                                                        this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"] = false; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    } 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipFilters"] = [
                                                                        {"search": this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"]}, 
                                                                        {"posttype": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"]}, 
                                                                        {"taxonomy": this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"]} 
                                                                    ]; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    } 
                                        />
                                        <label for="search"> Search</label>
                                        <input 
                                            type="checkbox" 
                                            className="ml-1 mt-1" 
                                            id="relationshipposttype" 
                                            name="posttype" 
                                            value={this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"]}
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"] = event.target.checked; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    } else{ 
                                                                        this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"] = false; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    } 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipFilters"] = [
                                                                        {"search": this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"]}, 
                                                                        {"posttype": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"]}, 
                                                                        {"taxonomy": this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"]} 
                                                                    ]; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                    } 
                                        />
                                        <label for="posttype"> Post Type</label>
                                        <input 
                                            type="checkbox" 
                                            className="ml-1 mt-1" 
                                            id="relationshiptaxonomy" 
                                            name="taxonomy" 
                                            value={this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"]}
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"] = event.target.checked; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } else{ 
                                                                        this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"] = false; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipFilters"] = [
                                                                        {"search": this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"]}, 
                                                                        {"posttype": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"]}, 
                                                                        {"taxonomy": this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"]} 
                                                                    ]; 
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                    } 
                                        />
                                        <label for="taxonomy"> Taxonomy</label><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Elements</label><br></br>
                                    <input 
                                        type="checkbox" 
                                        className="ml-1 mt-1" 
                                        id="search" 
                                        name="search" 
                                        value={this.context.displayComponents[this.props.relationshipIndex]["relationshipFeaturedImage"]}
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipFeaturedImage"] = event.target.checked; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                } 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipElements"] = [ 
                                                                    {"featuredimage": this.context.displayComponents[this.props.relationshipIndex]["relationshipFeaturedImage"]} 
                                                                ]; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    />
                                    <label for="search">Featured Image</label><br></br>
                                </div> */}
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Minimum posts</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        type="number" 
                                        id="relationshipminimumposts" 
                                        value={this.context.displayComponents[this.props.relationshipIndex]["relationshipMinimumPosts"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipMinimumPosts"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    > 
                                    </input>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Maximum posts</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        type="number" 
                                        id="relationshipmaximumposts" 
                                        value={this.context.displayComponents[this.props.relationshipIndex]["relationshipMaximumPosts"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipMaximumPosts"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    > 
                                    </input>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto"  
                                        id="relationshippostobject" 
                                        value="relationshippostobject"
                                        //checked={this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]} 
                                        checked={(this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] == undefined) ? true : this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] } 
                                        onClick ={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"] = false; 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipReturnFormat"] =  [ 
                                                                        {"postobject": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]},  
                                                                        {"postid": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]},
                                                                    ]  
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="relationshippostobject">Post Object</label>
                                    <input 
                                        type="radio" 
                                        className="mr-2 ml-2 my-auto" 
                                        id="relationsshippostid" 
                                        value="relationsshippostid"
                                        checked={this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]} 
                                        onClick ={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] = false; 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipReturnFormat"] =  [  
                                                                        {"postobject": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]}, 
                                                                        {"postid": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]},
                                                                    ]  
                                                                    this.context.setDisplayComponents(this.context.displayComponents);    
                                                                }  
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="relationsshippostid">Post ID</label>
                                </div>
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Conditional Logic</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                value={this.context.displayComponents[this.props.relationshipIndex]["relationshipConditionalLogic"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipConditionalLogic"] = event.target.checked; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    if(event.target.checked){
                                                                        this.setState({conditionalLogic: "yes"}); 
                                                                    } else {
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
                                                id="relationshipareawrapperattributeswidth" 
                                                name="relationshipareawrapperattributeswidth" 
                                                value={this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesWidth"] =event.target.value; 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesId"]}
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
                                                id="relationshipareawrapperattributesclass" 
                                                name="relationshipareawrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesClass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesClass"] = event.target.value;
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesId"]}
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
                                                id="relationshipareawrapperattributesid" 
                                                name="relationshipareawrapperattributesid" 
                                                value={this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesId"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesId"] =event.target.value; 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesId"]}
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
                                                        (this.state.showRelationshipComponentFields) ? 
                                                            this.setState({showRelationshipComponentFields: false}) : 
                                                            this.setState({showRelationshipComponentFields: true}); 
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
                        {/* <label className="nopadding" for="relationship"> <i className="fa fa-handshake-o float-left ml-3 mr-3" aria-hidden="true"></i>Relationship</label><br></br> */}
                        <label className="nopadding" for="relationship"> <i className="fa fa-handshake-o float-left ml-3 mr-3" aria-hidden="true"></i><b>Relationship : {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipLabel"] : "" }</b></label><br></br>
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
                                                this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipName, this.props.groupFieldIndex);
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupRelationshipIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                    }
                        ></i>
                        {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].flagclone === false)  ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                var setlabelname = false;
                            var alterlabel;
                            var labelrelationship = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].postObjectLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipLabel.indexOf('copy') != -1){
                                    setlabelname = true;
                                    alterlabel = labelrelationship.replace(labelrelationship.slice(labelrelationship.indexOf('copy'),labelrelationship.length),'');
                                }
                                else{
                                    setlabelname = false;
                                }
                            }
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupRelationshipIndex + 1, 0, {"field_name": "relationship",
                                                    "field_index" : `relationship${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]+1}-${this.makeid(5)}`,
                                                    "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].cloneIndex + 1 ,
                                                    "flagclone" : true,
                                                    "relationshipLabel" : setlabelname ? 
                                                        alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].cloneIndex
                                                    : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipLabel+'copy'+
                                                     this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].cloneIndex,
                                                    "relationshipName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipName,
                                                    "relationshipInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipInstructions,
                                                    "relationshipFilterByPostType" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipFilterByPostType,
                                                    "relationshipFilterByTaxonomy" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipFilterByTaxonomy,
                                                    "relationshipMinimumPosts" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipMinimumPosts,
                                                    "relationshipReturnFormat" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipReturnFormat,
                                                    "relationshipMaximumPosts" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipMaximumPosts,
                                                    "relationshipPostId" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipPostId,
                                                    "relationshipPostObject" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].relationshipPostObject,}); 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex].cloneIndex++ ;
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
                        <div className="text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="relationshiplabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="relationshiplabel" 
                                    name="relationshiplabel" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="relationshipname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="relationshipname" 
                                    name="relationshipname" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipName"]);
                                        if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipName"] === undefined) {
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="relationshiprequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="ml-1 mt-2" 
                                    type="checkbox" 
                                    id="relationshiprequired" 
                                    name="relationshiprequired" 
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipRequired"] = event.target.checked; 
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
                                    <label for="relationshipinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="relationshipinstructions" 
                                        name="relationshipinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipInstructions"] = event.target.value; 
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
                                            options={this.optionsFilterByPostTypeRelationship}
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipFilterByPostType"]}
                                            onChange={(options) => { 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipFilterByPostType"] = options; 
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
                                        options={this.optionsFilterByTaxonomyRelationship}
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipFilterByTaxonomy"]}                                        
                                        onChange={(options) => {
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipFilterByTaxonomy"] = options; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                        />
                                    </div>  
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Minimum posts</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        type="number" 
                                        id="relationshipminimumposts" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipMinimumPosts"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipMinimumPosts"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    > 
                                    </input>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Maximum posts</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        type="number" 
                                        id="relationshipmaximumposts" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipMaximumPosts"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipMaximumPosts"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    > 
                                    </input>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto"  
                                        id="relationshippostobject" 
                                        value="relationshippostobject"
                                        //checked={this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]} 
                                        checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostObject"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostObject"] } 
                                        onClick ={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostObject"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostId"] = false; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipReturnFormat"] =  [ 
                                                                        {"postobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostObject"]},  
                                                                        {"postid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostId"]},
                                                                    ]  
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                }
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="relationshippostobject">Post Object</label>
                                    <input 
                                        type="radio" 
                                        className="mr-2 ml-2 my-auto" 
                                        id="relationsshippostid" 
                                        value="relationsshippostid"
                                        checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostId"]} 
                                        onClick ={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostId"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostObject"] = false; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipReturnFormat"] =  [  
                                                                        {"postobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostObject"]}, 
                                                                        {"postid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRelationshipIndex]["relationshipPostId"]},
                                                                    ]  
                                                                    this.context.setDisplayComponents(this.context.displayComponents);    
                                                                }  
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    />
                                    <label className="my-auto" for="relationsshippostid">Post ID</label>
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
                    {/* <label className="nopadding" for="relationship"> <i className="fa fa-handshake-o float-left ml-3 mr-3" aria-hidden="true"></i>Relationship</label><br></br> */}
                    <label className="nopadding" for="relationship"> <i className="fa fa-handshake-o float-left ml-3 mr-3" aria-hidden="true"></i>Relationship : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipLabel"] : "" }</label><br></br>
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
                                            this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex].relationshipName, this.props.repeaterFieldIndex);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterRelationshipIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterRelationshipIndex, 0, {"field_name": "relationship"}); 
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
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="relationshiplabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="relationshiplabel" 
                                name="relationshiplabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="relationshipname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="relationshipname" 
                                name="relationshipname" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="relationshiprequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                            <input 
                                className="ml-1 mt-2" 
                                type="checkbox" 
                                id="relationshiprequired" 
                                name="relationshiprequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipRequired"] = event.target.checked; 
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
                                <label for="relationshipinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="relationshipinstructions" 
                                    name="relationshipinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipInstructions"] = event.target.value; 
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
                                        options={this.optionsFilterByPostTypeRelationship}
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipFilterByPostType"]}
                                        onChange={(options) => { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipFilterByPostType"] = options; 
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
                                    options={this.optionsFilterByTaxonomyRelationship}
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipFilterByTaxonomy"]}                                        
                                    onChange={(options) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipFilterByTaxonomy"] = options; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                    />
                                </div>  
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Minimum posts</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="number" 
                                    id="relationshipminimumposts" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipMinimumPosts"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipMinimumPosts"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            } 
                                > 
                                </input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Maximum posts</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="number" 
                                    id="relationshipmaximumposts" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipMaximumPosts"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipMaximumPosts"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                > 
                                </input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Return Format</label><br></br>
                                <input 
                                    type="radio" 
                                    className="mr-2 my-auto"  
                                    id="relationshippostobject" 
                                    value="relationshippostobject"
                                    //checked={this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]} 
                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostObject"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostObject"] } 
                                    onClick ={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostObject"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostId"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipReturnFormat"] =  [ 
                                                                    {"postobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostObject"]},  
                                                                    {"postid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostId"]},
                                                                ]  
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            } 
                                />
                                <label className="my-auto" for="relationshippostobject">Post Object</label>
                                <input 
                                    type="radio" 
                                    className="mr-2 ml-2 my-auto" 
                                    id="relationsshippostid" 
                                    value="relationsshippostid"
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostId"]} 
                                    onClick ={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostId"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostObject"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipReturnFormat"] =  [  
                                                                    {"postobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostObject"]}, 
                                                                    {"postid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRelationshipIndex]["relationshipPostId"]},
                                                                ]  
                                                                this.context.setDisplayComponents(this.context.displayComponents);    
                                                            }  
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            } 
                                />
                                <label className="my-auto" for="relationsshippostid">Post ID</label>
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