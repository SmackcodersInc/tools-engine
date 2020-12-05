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
            showCloseField: false,
            allowNullPostObject: "no",
            selectMultipleValues: "no",
            conditionalLogic: "no",
        }
        this.optionsFilterByPostTypePostObject = [];
        this.optionsFilterByTaxonomyPostObject = [];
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
                this.optionsFilterByPostTypePostObject = postTypeArray;              
            }
        }        
        catch (e) {
            console.log(e)
        }relationshiplabel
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

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="postobject">Post Object</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.postObjectIndex, 1); 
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
                                        (this.state.showPostObjectComponentFields) ? 
                                            this.setState({showPostObjectComponentFields: false}) : 
                                            this.setState({showPostObjectComponentFields: true})
                                    }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.postObjectIndex, 0, {"field_name": "postobject"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                ></i>
                <input 
                    type="text" 
                    className="form-control" 
                    id="postobject" 
                    name="postobject" 
                    style={{display: (this.state.showPostObjectComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showPostObjectComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="postobjectlabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control" 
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
                            <div className="form-group">
                                <label for="postobjectname"><b>Field Name</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="postobjectname" 
                                    name="postobjectname" 
                                    value={this.context.displayComponents[this.props.postObjectIndex]["postObjectName"]}
                                    onChange={(event) => {
                                                        this.context.displayComponents[this.props.postObjectIndex]["postObjectName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            }
                                /><br></br>
                            </div>
                            <div class="form-group">
                                <label for="postobjectinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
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
                            <div className="form-group">
                                <label for="postobjectrequired" className="mr-2"><b>Required</b></label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="postobjectrequired" 
                                    name="postobjectrequired" 
                                    value={this.context.displayComponents[this.props.postObjectIndex]["postObjectRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.postObjectIndex]["postObjectRequired"] = event.target.checked; 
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
                                    options={this.optionsFilterByPostTypePostObject}
                                    onChange={(options) => { 
                                                            this.context.displayComponents[this.props.postObjectIndex]["postObjectFilterByPostType"] = options; 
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
                                        options={this.optionsFilterByTaxonomyPostObject}
                                        onChange={(options) => {
                                                                this.context.displayComponents[this.props.postObjectIndex]["postObjectFilterByTaxonomy"] = options; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                />
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Allow Null?</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        value={this.context.displayComponents[this.props.postObjectIndex]["postObjectAllowNull"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.postObjectIndex]["postObjectAllowNull"] = event.target.checked; 
                                                            console.log("Display Components", this.context.displayComponents);
                                                            if(event.target.checked){
                                                                this.setState({allowNullPostObject: "yes"}); 
                                                            } 
                                                            else {
                                                                this.setState({allowNullPostObject: "no"}); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.allowNullPostObject == "yes") ? "left" : "right"}}>{this.state.allowNullPostObject}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Select multiple values?</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        value={this.context.displayComponents[this.props.postObjectIndex]["postObjectSelectMultipleValues"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.postObjectIndex]["postObjectSelectMultipleValues"] = event.target.checked; 
                                                            console.log("Display Components", this.context.displayComponents);
                                                            if(event.target.checked){
                                                                this.setState({selectMultipleValues: "yes"}); 
                                                            } 
                                                            else {
                                                                this.setState({selectMultipleValues: "no"}); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "yes") ? "left" : "right"}}>{this.state.selectMultipleValues}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label><b>Return Format</b></label><br></br>
                                <input 
                                    type="radio" 
                                    id="postobjectpostobject" 
                                    value="postobjectpostobject"
                                    checked={this.context.displayComponents[this.props.postObjectIndex]["postObjectPostObject"]} 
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
                                <label for="postobjectpostobject">Post Object</label>
                                <input 
                                    type="radio" 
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
                                <label for="postobjectpostid">Post ID</label>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Conditional Logic</b></label>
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
                            <div className="form-group">   
                                <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                            (this.state.showPostObjectComponentFields) ? 
                                                this.setState({showPostObjectComponentFields: false}) : 
                                                this.setState({showPostObjectComponentFields: true}); 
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