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
            showSmartView: false,
            showAdvancedView: false,
            showCloseField: false, 
            allowArchivesUrls: "no",
            conditionalLogic: "no",
            deletedCustomFieldStatus: false,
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
                this.optionsFilterByTaxonomyPageLink = postTaxonomyArray;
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
                    <label className="nopadding" for="pagelink"><i className="fa fa-link float-left ml-3 mr-3" aria-hidden="true"></i><b>Page Link</b></label><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.pageLinkIndex].field_index, this.context.displayComponents[this.props.pageLinkIndex].pageLinkName);
                                            this.context.displayComponents.splice(this.props.pageLinkIndex, 1); 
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
                                                (this.state.showPageLinkComponentFields) ? 
                                                    this.setState({showPageLinkComponentFields: false}) : 
                                                    this.setState({showPageLinkComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents.splice(this.props.pageLinkIndex, 0, {"field_name": "pagelink"}); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    type="text" 
                    className="form-control" 
                    id="pagelink" 
                    name="pagelink" 
                    style={{display: (this.state.showPageLinkComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showPageLinkComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="pagelinklabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="pagelinklabel" 
                                name="pagelinklabel" 
                                value={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkLabel"]}
                                onChange={(event) => {
                                                    this.context.displayComponents[this.props.pageLinkIndex]["pageLinkLabel"] = event.target.value;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="pagelinkname"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="pagelinkname" 
                                name="pagelinkname" 
                                value={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.pageLinkIndex]["pageLinkName"]);
                                    if(this.context.displayComponents[this.props.pageLinkIndex]["pageLinkName"] === "" || this.context.displayComponents[this.props.pageLinkIndex]["pageLinkName"] === undefined) {
                                        this.context.displayComponents[this.props.pageLinkIndex]["pageLinkName"] = this.context.displayComponents[this.props.pageLinkIndex]["pageLinkLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                    this.context.displayComponents[this.props.pageLinkIndex]["pageLinkName"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div> 
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="pagelinkrequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                            <input 
                                className="ml-1 mt-2" 
                                type="checkbox" 
                                id="pagelinkrequired" 
                                name="pagelinkrequired" 
                                checked={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.pageLinkIndex]["pageLinkRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>Advanced<i className="fa fa-angle-double-down fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>Advanced<i className="fa fa-angle-double-up fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : ""}
                            </span>
                    </div>
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="pagelinkinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control" 
                                    id="pagelinkinstructions" 
                                    name="pagelinkinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.pageLinkIndex]["pageLinkInstructions"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Filter by Post Type</b></label>
                                <Select
                                    className="col-md-8"
                                    closeMenuOnSelect={false}
                                    placeholder="All post types"
                                    // defaultValue={this.optionsFilterByPostType.options[0]}
                                    isMulti
                                    options={this.optionsFilterByPostTypePageLink}
                                    onChange={(options) => { 
                                                            this.context.displayComponents[this.props.pageLinkIndex]["pageLinkFilterByPostType"] = options; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                    // styles={colourStyles}
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Filter by Taxonomy</b></label>
                                <Select
                                    className="col-md-8"
                                    closeMenuOnSelect={false}
                                    placeholder="All taxonomies"
                                    // defaultValue={this.optionsFilterByPostType.options[0]}
                                    isMulti
                                    options={this.optionsFilterByTaxonomyPageLink}
                                    onChange={(options) => {
                                                            this.context.displayComponents[this.props.pageLinkIndex]["pageLinkFilterByTaxonomy"] = options; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                    // styles={colourStyles}
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Allow Null?</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkAllowNull"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pageLinkAllowNull"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                                if(event.target.checked){
                                                                    this.setState({allowNullPostObject: "Yes"});   
                                                                } else {
                                                                    this.setState({allowNullPostObject: "No"}); 
                                                                } 
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.allowNullPostObject == "yes") ? "left" : "right"}}>{this.state.allowNullPostObject}</span>
                                    </label>
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Allow Archives URLs</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkAllowArchives"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pageLinkAllowArchives"] = event.target.value; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                                if(event.target.checked){
                                                                    this.setState({allowArchivesUrls: "yes"});    
                                                                } else {
                                                                    this.setState({allowArchivesUrls: "no"}); 
                                                                } 
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.allowArchivesUrls == "yes") ? "left" : "right"}}>{this.state.allowArchivesUrls}</span>
                                    </label>
                                </div>
                            </div> */}
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Select multiple values?</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkSelectMultipleValues"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pageLinkSelectMultipleValues"] = event.target.checked;
                                                                console.log("Display Components", this.context.displayComponents);
                                                                if(event.target.checked){
                                                                    this.setState({selectMultipleValues: "Yes"}); 
                                                                } 
                                                                else {
                                                                    this.setState({selectMultipleValues: "No"}); 
                                                                } 
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "yes") ? "left" : "right"}}>{this.state.selectMultipleValues}</span>
                                    </label>
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Conditional Logic</b></label>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkConditionalLogic"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pageLinkConditionalLogic"] = event.target.value; 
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
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="pagelinkareawrapperattributeswidth" 
                                            name="pagelinkareawrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesId"]}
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
                                            id="pagelinkareawrapperattributesclass" 
                                            name="pagelinkareawrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesClass"] = event.target.value; 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesId"]}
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
                                            id="pagelinkareawrapperattributesid" 
                                            name="pagelinkareawrapperattributesid" 
                                            value={this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesId"] =event.target.value;
                                                                this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.pageLinkIndex]["pageLinkareaWrapperAttributesId"]}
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
                                                    (this.state.showPageLinkComponentFields) ? 
                                                        this.setState({showPageLinkComponentFields: false}) : 
                                                        this.setState({showPageLinkComponentFields: true}); 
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