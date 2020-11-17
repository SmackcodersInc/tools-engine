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
            showCloseField: false,
            conditionalLogic: "no",
        }
        this.optionsFilterByPostTypeRelationship = [];
        this.optionsFilterByTaxonomyRelationship = [];
    }

    componentDidMount () {
        this.getPostTypes();
        this.getTaxonomyTypes();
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
                this.optionsFilterByTaxonomyPostObject = postTaxonomyArray;
                this.optionsFilterByTaxonomyRelationship = postTaxonomyArray;
            }
        }        
        catch (e) {
            console.log(e)
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="relationship">Relationship</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.relationshipIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showRelationshipComponentFields) ? this.setState({showRelationshipComponentFields: false}) : this.setState({showRelationshipComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.relationshipIndex, 0, {"field_name": "relationship"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" className="form-control" id="relationship" name="relationship" style={{display: (this.state.showRelationshipComponentFields) ? "none" : "block"}} />
                {(this.state.showRelationshipComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="relationshiplabel"><b>Field Label</b></label>
                                <input className="form-control" type="text" id="relationshiplabel" name="relationshiplabel" onChange={(event) => {this.context.displayComponents[this.props.relationshipIndex]["relationshiplabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div className="form-group">
                                <label for="relationshipname"><b>Field Name</b></label>
                                <input className="form-control" type="text" id="relationshipname" name="relationshipname" onChange={(event) => {this.context.displayComponents[this.props.relationshipIndex]["relationshipname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div class="form-group">
                                <label for="relationshipinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" id="relationshipinstructions" name="relationshipinstructions" rows="4" cols="25" onClick={(event)=>{ this.context.displayComponents[this.props.relationshipIndex]["relationshipInstructions"] = event.target.value; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="relationshiprequired" className="mr-2"><b>Required</b></label>
                                <input className="form-control" type="checkbox" id="relationshiprequired" name="relationshiprequired" onClick={(event)=>{ this.context.displayComponents[this.props.relationshipIndex]["relationshiprequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Filter by Post Type</b></label>
                                <Select
                                        closeMenuOnSelect={false}
                                        placeholder="All post types"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByPostTypeRelationship}
                                        onChange={(options) => { this.context.displayComponents[this.props.relationshipIndex]["relationshipFilterByPostType"] = options; this.context.setFilterByPostTypeRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipFilterByPostType"]); }}
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Filter by Taxonomy</b></label>
                                <Select
                                    closeMenuOnSelect={false}
                                    placeholder="All taxonomies"
                                    // defaultValue={this.optionsFilterByPostType.options[0]}
                                    isMulti
                                    options={this.optionsFilterByTaxonomyRelationship}
                                    onChange={(options) => {this.context.displayComponents[this.props.relationshipIndex]["relationshipFilterByTaxonomy"] = options; this.context.setFilterByTaxonomyRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipFilterByTaxonomy"]); }}
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Filters</b></label><br></br>
                                    <input 
                                        type="checkbox" 
                                        id="relationshipsearch" 
                                        name="search" 
                                        value="relationshipsearch" 
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"] = 1; 
                                                                    this.context.setSearchRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"]); 
                                                                } else{ 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"] = 0; 
                                                                    this.context.setSearchRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"]); 
                                                                } 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipFilters"] = [{"search": this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"]}, {"posttype": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"]}, {"taxonomy": this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"]} ]; 
                                                                this.context.setFiltersRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipFilters"]); 
                                                            }
                                                } 
                                    />
                                    <label for="search"> Search</label><br></br>
                                    <input 
                                        type="checkbox" 
                                        id="relationshipposttype" 
                                        name="posttype" 
                                        value="relationshipposttype" 
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"] = 1; 
                                                                    this.context.setPostTypeRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"]); 
                                                                } else{ 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"] = 0; 
                                                                    this.context.setPostTypeRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"]); 
                                                                } 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipFilters"] = [{"search": this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"]}, {"posttype": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"]}, {"taxonomy": this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"]} ]; 
                                                                this.context.setFiltersRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipFilters"]); 
                                                            }
                                                } 
                                    />
                                    <label for="posttype"> Post Type</label><br></br>
                                    <input 
                                        type="checkbox" 
                                        id="relationshiptaxonomy" 
                                        name="taxonomy" 
                                        value="relationshiptaxonomy" 
                                        onClick={(event) => { 
                                                                if(event.target.checked) { 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"] = 1; 
                                                                    this.context.setTaxonomyRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"]); 
                                                                } else{ 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"] = 0; 
                                                                    this.context.setTaxonomyRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"]); 
                                                                } 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipFilters"] = [{"search": this.context.displayComponents[this.props.relationshipIndex]["relationshipSearch"]}, {"posttype": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostType"]}, {"taxonomy": this.context.displayComponents[this.props.relationshipIndex]["relationshipTaxonomy"]} ]; 
                                                                this.context.setFiltersRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipFilters"]); 
                                                            }
                                                } 
                                    />
                                    <label for="taxonomy"> Taxonomy</label><br></br>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Elements</b></label>
                                <input 
                                    type="checkbox" 
                                    id="search" 
                                    name="search" 
                                    value="Search" 
                                    onClick={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipFeaturedImage"] = 1; 
                                                                this.context.setFeaturedImageRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipFeaturedImage"]); 
                                                            } 
                                                            this.context.displayComponents[this.props.relationshipIndex]["relationshipElements"] = [ {"featuredimage": this.context.displayComponents[this.props.relationshipIndex]["relationshipFeaturedImage"]} ]; 
                                                            this.context.setElementsRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipElements"]); 
                                                        }
                                            } 
                                />
                                <label for="search">Featured Image</label><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Minimum posts</b></label>
                                <input className="form-control" type="number" id="relationshipminimumposts" onChange={(event) => { this.context.displayComponents[this.props.relationshipIndex]["relationshipMinimumPosts"] = event.target.value; this.context.setMinimumPostsRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipMinimumPosts"]); }} ></input>
                            </div>
                            <div className="form-group">
                                <label><b>Maximum posts</b></label>
                                <input className="form-control" type="number" id="relationshipmaximumposts" onChange={(event) => { this.context.displayComponents[this.props.relationshipIndex]["relationshipMaximumPosts"] = event.target.value; this.context.setMaximumPostsRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipMaximumPosts"]); }} ></input>
                            </div>
                            <div className="form-group">
                                <label><b>Return Format</b></label><br></br>
                                <input 
                                    type="radio"  
                                    id="relationshippostobject" 
                                    value="relationshippostobject" 
                                    checked={(this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] == 1) ? true : false} 
                                    onClick ={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] = 1; 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"] = 0; 
                                                                this.context.setPostObjectRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]); 
                                                                this.context.setPostIdRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]); 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipReturnFormat"] = [{"postobject": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]}, {"postid": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]} ]; 
                                                                this.context.setReturnFormatRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipReturnFormat"]); 
                                                            }  
                                                        }
                                            } 
                                />
                                <label for="relationshippostobject">Post Object</label>
                                <input 
                                    type="radio" 
                                    id="relationsshippostid" 
                                    value="relationsshippostid" 
                                    checked={(this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"] == 1) ? true : false} 
                                    onClick ={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"] = 1; 
                                                                this.context.setPostIdRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]); 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] = 0;  
                                                                this.context.setPostObjectRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]); 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipReturnFormat"] = [{"postobject": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]}, {"postid": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]} ]; 
                                                                this.context.setReturnFormatRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipReturnFormat"]); 
                                                            }  
                                                        }
                                            } 
                                />
                                <label for="relationsshippostid">Post ID</label>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Conditional Logic</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({conditionalLogic: "yes"}); 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipConditionalLogic"] = 1; 
                                                                this.context.setConditionalLogicRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipConditionalLogic"]); 
                                                            } else {
                                                                this.setState({conditionalLogic: "no"}); 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipConditionalLogic"] = 0; 
                                                                this.context.setConditionalLogicRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipConditionalLogic"]); 
                                                            }
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                </label>
                            </div>
                            <div className="form-group">
                            <label><b>Wrapper Attributes</b></label>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                            <input 
                                                className="form-control" 
                                                type="number" 
                                                onBlur={(event)=>{
                                                                    if(this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributesWidth"] == "") { 
                                                                        console.log("width"); 
                                                                        this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                    } 
                                                                    var width = {"width" : event.target.value}; 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributes"][0] = width; 
                                                                    this.context.setWrapperAttributesRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributes"]); 
                                                                }
                                                        }
                                            ></input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            onBlur={(event)=>{ 
                                                                if(this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributesClass"] == "") { 
                                                                    console.log("class"); 
                                                                    this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var classWrapper = {"class" : event.target.value}; 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributes"][1] = classWrapper; 
                                                                this.context.setWrapperAttributesRelationshipArray(this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributes"]); 
                                                            }
                                                    }>
                                        </input>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            onBlur={(event)=>{ 
                                                                if(this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributesId"] == "") { 
                                                                    console.log("id"); this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var id = {"id" : event.target.value}; this.context.displayComponents[this.props.relationshipIndex]["relationshipWrapperAttributes"][2] = id; 
                                                                this.context.setWrapperAttributesRelationshipArray(this.context.displayComponents[this.props.relationshipIndexIndex]["relationshipWrapperAttributes"]); 
                                                            }
                                                    }>
                                        </input>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                : "" }
                 {(this.state.showCloseField) ?
                <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showRelationshipComponentFields) ? this.setState({showRelationshipComponentFields: false}) : this.setState({showRelationshipComponentFields: true}); }} >Close Field</button>
                : "" }
            </div> 
        );
    }
}