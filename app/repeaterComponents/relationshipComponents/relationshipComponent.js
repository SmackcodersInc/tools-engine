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
            deletedCustomSubFieldStatus: false,
        }
        this.optionsFilterByPostTypeRelationship = [];
        this.optionsFilterByTaxonomyRelationship = [];
    }

    componentDidMount () {
        this.getPostTypes();
        this.getTaxonomyTypes();

        if(this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostObject"] == undefined){
            this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostObject"] = true; 
            this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostId"] = false; 
            this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipReturnFormat"] =  [ 
                {"postobject": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostObject"]},  
                {"postid": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostId"]},
            ]  
            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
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
                    {/* <label className="nopadding" for="relationship"> <i className="fa fa-handshake-o float-left ml-3 mr-3" aria-hidden="true"></i><b>Relationship</b></label><br></br> */}
                    <label className="nopadding" for="relationship"> <i className="fa fa-handshake-o float-left ml-3 mr-3" aria-hidden="true"></i><b>Relationship : {(this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipLabel"] !== undefined) ? this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipLabel"] : "" }</b></label><br></br>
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
                                            this.deleteCustomSubFields(this.context.displayRepeaterComponents[this.props.relationshipIndex].field_index, this.context.displayRepeaterComponents[this.props.relationshipIndex].relationshipName);
                                            this.context.displayRepeaterComponents.splice(this.props.relationshipIndex, 1); 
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
                                                (this.state.showRelationshipComponentFields) ? 
                                                    this.setState({showRelationshipComponentFields: false}) : 
                                                    this.setState({showRelationshipComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayRepeaterComponents.splice(this.props.relationshipIndex, 0, {"field_name": "relationship"}); 
                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                            }
                                }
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="relationshiplabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="relationshiplabel" 
                                name="relationshiplabel" 
                                value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipLabel"]}
                                onChange={(event) => {
                                                        this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipLabel"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="relationshipname"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="relationshipname" 
                                name="relationshipname" 
                                value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipName"]);
                                    if(this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipName"] === "" || this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipName"] === undefined) {
                                        this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipName"] = this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipName"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="relationshiprequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                            <input 
                                className="ml-1 mt-2" 
                                type="checkbox" 
                                id="relationshiprequired" 
                                name="relationshiprequired" 
                                value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipRequired"] = event.target.checked; 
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
                                <label for="relationshipinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="relationshipinstructions" 
                                    name="relationshipinstructions" rows="4" cols="25" 
                                    value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipInstructions"] = event.target.value; 
                                                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                        console.log("Display Components", this.context.displayRepeaterComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Filter by Post Type</b></label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                        className="text-align-left select"
                                        closeMenuOnSelect={false}
                                        placeholder="All post types"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByPostTypeRelationship}
                                        onChange={(options) => { 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipFilterByPostType"] = options; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                console.log("Display Components", this.context.displayRepeaterComponents); 
                                                            }
                                                }
                                    />
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Filter by Taxonomy</b></label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                    className="text-align-left select"
                                    closeMenuOnSelect={false}
                                    placeholder="All taxonomies"
                                    // defaultValue={this.optionsFilterByPostType.options[0]}
                                    isMulti
                                    options={this.optionsFilterByTaxonomyRelationship}
                                    onChange={(options) => {
                                                            this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipFilterByTaxonomy"] = options; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            }
                                    />
                                </div>  
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Filters</b></label><br></br>
                                    <input 
                                        type="checkbox" 
                                        className="ml-1 mt-1" 
                                        id="relationshipsearch" 
                                        name="search" 
                                        value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipSearch"]}
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipSearch"] = event.target.checked; 
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                                } else{ 
                                                                    this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipSearch"] = false; 
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                                } 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipFilters"] = [
                                                                    {"search": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipSearch"]}, 
                                                                    {"posttype": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostType"]}, 
                                                                    {"taxonomy": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipTaxonomy"]} 
                                                                ]; 
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                } 
                                    />
                                    <label for="search"> Search</label>
                                    <input 
                                        type="checkbox" 
                                        className="ml-1 mt-1" 
                                        id="relationshipposttype" 
                                        name="posttype" 
                                        value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostType"]}
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostType"] = event.target.checked; 
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                                } else{ 
                                                                    this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostType"] = false; 
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                                                                } 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipFilters"] = [
                                                                    {"search": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipSearch"]}, 
                                                                    {"posttype": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostType"]}, 
                                                                    {"taxonomy": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipTaxonomy"]} 
                                                                ]; 
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
                                                            }
                                                } 
                                    />
                                    <label for="posttype"> Post Type</label>
                                    <input 
                                        type="checkbox" 
                                        className="ml-1 mt-1" 
                                        id="relationshiptaxonomy" 
                                        name="taxonomy" 
                                        value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipTaxonomy"]}
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipTaxonomy"] = event.target.checked; 
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                } else{ 
                                                                    this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipTaxonomy"] = false; 
                                                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                                } 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipFilters"] = [
                                                                    {"search": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipSearch"]}, 
                                                                    {"posttype": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostType"]}, 
                                                                    {"taxonomy": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipTaxonomy"]} 
                                                                ]; 
                                                                console.log("Display Components", this.context.displayRepeaterComponents); 
                                                            }
                                                } 
                                    />
                                    <label for="taxonomy"> Taxonomy</label><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Elements</b></label><br></br>
                                <input 
                                    type="checkbox" 
                                    className="ml-1 mt-1" 
                                    id="search" 
                                    name="search" 
                                    value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipFeaturedImage"]}
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipFeaturedImage"] = event.target.checked; 
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            } 
                                                            this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipElements"] = [ 
                                                                {"featuredimage": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipFeaturedImage"]} 
                                                            ]; 
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            } 
                                />
                                <label for="search">Featured Image</label><br></br>
                            </div> */}
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Minimum posts</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="number" 
                                    id="relationshipminimumposts" 
                                    value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipMinimumPosts"]}
                                    onChange={(event) => { 
                                                            this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipMinimumPosts"] = event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            } 
                                > 
                                </input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Maximum posts</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="number" 
                                    id="relationshipmaximumposts" 
                                    value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipMaximumPosts"]}
                                    onChange={(event) => { 
                                                            this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipMaximumPosts"] = event.target.value; 
                                                            this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            console.log("Display Components", this.context.displayRepeaterComponents); 
                                                        }
                                            } 
                                > 
                                </input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Return Format</b></label><br></br>
                                <input 
                                    type="radio" 
                                    className="mr-2 my-auto"  
                                    id="relationshippostobject" 
                                    value="relationshippostobject"
                                    //checked={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostObject"]} 
                                    checked={(this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostObject"] == undefined) ? true : this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostObject"] } 
                                    onClick ={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostObject"] = event.target.checked; 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostId"] = false; 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipReturnFormat"] =  [ 
                                                                    {"postobject": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostObject"]},  
                                                                    {"postid": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostId"]},
                                                                ]  
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            } 
                                />
                                <label className="my-auto" for="relationshippostobject">Post Object</label>
                                <input 
                                    type="radio" 
                                    className="mr-2 ml-2 my-auto" 
                                    id="relationsshippostid" 
                                    value="relationsshippostid"
                                    checked={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostId"]} 
                                    onClick ={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostId"] = event.target.checked; 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostObject"] = false; 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipReturnFormat"] =  [  
                                                                    {"postobject": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostObject"]}, 
                                                                    {"postid": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipPostId"]},
                                                                ]  
                                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);    
                                                            }  
                                                            console.log("Display Components", this.context.displayRepeaterComponents);
                                                        }
                                            } 
                                />
                                <label className="my-auto" for="relationsshippostid">Post ID</label>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Conditional Logic</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipConditionalLogic"]}
                                            onClick={(event)=>{
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipConditionalLogic"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayRepeaterComponents);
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
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="relationshipareawrapperattributeswidth" 
                                            name="relationshipareawrapperattributeswidth" 
                                            value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesId"]}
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
                                            id="relationshipareawrapperattributesclass" 
                                            name="relationshipareawrapperattributesclass" 
                                            value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesClass"] = event.target.value;
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesId"]}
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
                                            id="relationshipareawrapperattributesid" 
                                            name="relationshipareawrapperattributesid" 
                                            value={this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayRepeaterComponents[this.props.relationshipIndex]["relationshipAreaWrapperAttributesId"]}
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
        );
    }
}