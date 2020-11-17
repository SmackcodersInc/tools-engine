import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';
import axios from 'axios';

export default class PageLinkComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showPageLinkComponentFields: false,
            showCloseField: false, 
            allowArchivesUrls: "no",
            conditionalLogic: "no",
        }
        this.optionsFilterByPostTypePageLink = [];
        this.optionsFilterByTaxonomyPageLink = [];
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
                this.optionsFilterByPostTypePageLink = postTypeArray;             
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
                this.optionsFilterByTaxonomyPageLink = postTaxonomyArray;
            }
        }        
        catch (e) {
            console.log(e)
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="pagelink">Page Link</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.pageLinkIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showPageLinkComponentFields) ? this.setState({showPageLinkComponentFields: false}) : this.setState({showPageLinkComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.pageLinkIndex, 0, {"field_name": "pagelink"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" className="form-control" id="pagelink" name="pagelink" style={{display: (this.state.showPageLinkComponentFields) ? "none" : "block"}} />
                {(this.state.showPageLinkComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="pagelinklabel"><b>Field Label</b></label>
                                <input className="form-control" type="text" id="pagelinklabel" name="pagelinklabel" onChange={(event) => {this.context.displayComponents[this.props.pageLinkIndex]["pagelinklabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div>
                            <div className="form-group">
                                <label for="pagelinkname"><b>Field Name</b></label>
                                <input className="form-control" type="text" id="pagelinkname" name="pagelinkname" onChange={(event) => {this.context.displayComponents[this.props.pageLinkIndex]["pagelinkname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                            </div> 
                            <div class="form-group">
                                <label for="pagelinkinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" id="pagelinkinstructions" name="pagelinkinstructions" rows="4" cols="25" onClick={(event)=>{ this.context.displayComponents[this.props.pageLinkIndex]["pagelinkInstructions"] = event.target.value; console.log("Display Components", this.context.displayComponents); }} /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="pagelinkrequired" className="mr-2"><b>Required</b></label>
                                <input className="form-control" type="checkbox" id="pagelinkrequired" name="pagelinkrequired" onClick={(event)=>{ this.context.displayComponents[this.props.pageLinkIndex]["pagelinkrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Filter by Post Type</b></label>
                                <Select
                                    closeMenuOnSelect={false}
                                    placeholder="All post types"
                                    // defaultValue={this.optionsFilterByPostType.options[0]}
                                    isMulti
                                    options={this.optionsFilterByPostTypePageLink}
                                    onChange={(options) => { this.context.displayComponents[this.props.pageLinkIndex]["pagelinkFilterByPostType"] = options; this.context.setFilterByPostTypePageLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkFilterByPostType"]); }}
                                    // styles={colourStyles}
                                />
                            </div>
                            <div className="form-group">
                                <label><b>Filter by Taxonomy</b></label>
                                <Select
                                    closeMenuOnSelect={false}
                                    placeholder="All taxonomies"
                                    // defaultValue={this.optionsFilterByPostType.options[0]}
                                    isMulti
                                    options={this.optionsFilterByTaxonomyPageLink}
                                    onChange={(options) => {this.context.displayComponents[this.props.pageLinkIndex]["pagelinkFilterByTaxonomy"] = options; this.context.setFilterByTaxonomyPageLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkFilterByTaxonomy"]); }}
                                    // styles={colourStyles}
                                />
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Allow Null?</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({allowNullPostObject: "yes"}); 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pagelinkAllowNull"] = 1; 
                                                                this.context.setAllowNullPageLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkAllowNull"]); 
                                                            } else {
                                                                this.setState({allowNullPostObject: "no"}); 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pagelinkAllowNull"] = 0; 
                                                                this.context.setAllowNullPageLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkAllowNull"]);
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.allowNullPostObject == "yes") ? "left" : "right"}}>{this.state.allowNullPostObject}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Allow Archives URLs</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({allowArchivesUrls: "yes"}); 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pagelinkAllowArchives"] = 1; 
                                                                this.context.setAllowArchivesUrlsPageLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkAllowArchives"]); 
                                                            } else {
                                                                this.setState({allowArchivesUrls: "no"}); 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pagelinkAllowArchives"] = 0; 
                                                                this.context.setAllowArchivesUrlsPageLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkAllowArchives"]); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.allowArchivesUrls == "yes") ? "left" : "right"}}>{this.state.allowArchivesUrls}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Select multiple values?</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({selectMultipleValues: "yes"}); 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pagelinkSelectMultipleValues"] = 1; 
                                                                this.context.setSelectMultipleValuesPageLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkSelectMultipleValues"]); 
                                                            } else {
                                                                this.setState({selectMultipleValues: "no"}); 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pagelinkSelectMultipleValues"] = 0; 
                                                                this.context.setSelectMultipleValuesPageLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkSelectMultipleValues"]); 
                                                            } 
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "yes") ? "left" : "right"}}>{this.state.selectMultipleValues}</span>
                                </label>
                            </div>
                            <div className="form-group">
                                <label className="mr-2"><b>Conditional Logic</b></label>
                                <label className="switch">
                                    <input 
                                        type="checkbox" 
                                        onClick={(event)=>{
                                                            if(event.target.checked){
                                                                this.setState({conditionalLogic: "yes"}); 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pagelinkConditionalLogic"] = 1; 
                                                                this.context.setConditionalLogicPageLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkConditionalLogic"]); 
                                                            } else {
                                                                this.setState({conditionalLogic: "no"}); 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pagelinkConditionalLogic"]  = 0; 
                                                                this.context.setConditionalLogicPageLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkConditionalLogic"] ); 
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
                                                                    if(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributesWidth"] == "") { 
                                                                        console.log("width"); 
                                                                        this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                    } 
                                                                    var width = {"width" : event.target.value}; 
                                                                    this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributes"][0] = width; 
                                                                    this.context.setWrapperAttributesLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributes"]); 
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
                                                                if(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributesClass"] == "") { 
                                                                    console.log("class"); 
                                                                    this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var classWrapper = {"class" : event.target.value}; 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributes"][1] = classWrapper; 
                                                                this.context.setWrapperAttributesLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributes"]); 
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
                                                                if(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributesId"] == "") { 
                                                                    console.log("id"); this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributes"] = [{"width": ""}, {"class": ""}, {"id": ""}]; 
                                                                } 
                                                                var id = {"id" : event.target.value}; this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributes"][2] = id; 
                                                                this.context.setWrapperAttributesLinkArray(this.context.displayComponents[this.props.pageLinkIndex]["pagelinkWrapperAttributes"]); 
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
                <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showPageLinkComponentFields) ? this.setState({showPageLinkComponentFields: false}) : this.setState({showPageLinkComponentFields: true}); }} >Close Field</button>
                : "" }
            </div> 
        );
    }
}