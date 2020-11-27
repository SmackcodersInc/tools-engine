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
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.relationshipIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <i className="fa fa-pencil float-right" 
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
                        ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.relationshipIndex, 0, {"field_name": "relationship"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                ></i>
                <input 
                    type="text" 
                    className="form-control" 
                    id="relationship" 
                    name="relationship" 
                    style={{display: (this.state.showRelationshipComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showRelationshipComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="relationshiplabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control" 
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
                            <div className="form-group">
                                <label for="relationshipname"><b>Field Name</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="relationshipname" 
                                    name="relationshipname" 
                                    value={this.context.displayComponents[this.props.relationshipIndex]["relationshipName"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.relationshipIndex]["relationshipName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div class="form-group">
                                <label for="relationshipinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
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
                            <div className="form-group">
                                <label for="relationshiprequired" className="mr-2"><b>Required</b></label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="relationshiprequired" 
                                    name="relationshiprequired" 
                                    value={this.context.displayComponents[this.props.relationshipIndex]["relationshipRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.relationshipIndex]["relationshipRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Filter by Post Type</b></label>
                                <Select
                                        closeMenuOnSelect={false}
                                        placeholder="All post types"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByPostTypeRelationship}
                                        onChange={(options) => { 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipFilterByPostType"] = options; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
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
                                    onChange={(options) => {
                                                            this.context.displayComponents[this.props.relationshipIndex]["relationshipFilterByTaxonomy"] = options; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Filters</b></label><br></br>
                                    <input 
                                        type="checkbox" 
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
                                    <label for="search"> Search</label><br></br>
                                    <input 
                                        type="checkbox" 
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
                                    <label for="posttype"> Post Type</label><br></br>
                                    <input 
                                        type="checkbox" 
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
                            <div className="form-group">
                                <label className="mr-2"><b>Elements</b></label><br></br>
                                <input 
                                    type="checkbox" 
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
                            </div>
                            <div className="form-group">
                                <label><b>Minimum posts</b></label>
                                <input 
                                    className="form-control" 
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
                            <div className="form-group">
                                <label><b>Maximum posts</b></label>
                                <input 
                                    className="form-control" 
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
                            <div className="form-group">
                                <label><b>Return Format</b></label><br></br>
                                <input 
                                    type="radio"  
                                    id="relationshippostobject" 
                                    value="relationshippostobject"
                                    checked={this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]} 
                                    onClick ={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"] = false; 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipReturnFormat"] =  [   
                                                                    {"postid": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]},
                                                                    {"postobject": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]},
                                                                ]  
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            } 
                                />
                                <label for="relationshippostobject">Post Object</label>
                                <input 
                                    type="radio" 
                                    id="relationsshippostid" 
                                    value="relationsshippostid"
                                    checked={this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]} 
                                    onClick ={(event) => { 
                                                            if(event.target.checked) { 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"] = false; 
                                                                this.context.displayComponents[this.props.relationshipIndex]["relationshipReturnFormat"] =  [   
                                                                    {"postid": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostId"]},
                                                                    {"postobject": this.context.displayComponents[this.props.relationshipIndex]["relationshipPostObject"]},
                                                                ]  
                                                                this.context.setDisplayComponents(this.context.displayComponents);    
                                                            }  
                                                            console.log("Display Components", this.context.displayComponents);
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
                            <div className="form-group">   
                                <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                            </div>
                        </div>
                    </div>
                </div>
                : "" }
                {(this.state.showCloseField) ?
                    <button 
                        type="button" 
                        className="btn btn-light btn-sm border float-bottom text-center" 
                        onClick={(event)=>{ 
                                            this.setState({ showCloseField: false}); 
                                            (this.state.showRelationshipComponentFields) ? 
                                                this.setState({showRelationshipComponentFields: false}) : 
                                                this.setState({showRelationshipComponentFields: true}); 
                                        }
                                } 
                    >
                        Close Field
                    </button>
                : "" }
            </div> 
        );
    }
}