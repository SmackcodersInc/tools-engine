import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';
import axios from 'axios';

export default class TaxonomyComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTaxonomyComponentFields: false,
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
            createTermsRelation: "no",
            saveTermsRelation: "no",
            loadTermsRelation: "no",
            conditionalLogic: "no",
            deletedCustomSubFieldStatus: false,
        }
        // this.optionsRelationTaxonomy = [
        //     {
        //         options: [
        //             { label: "Category", value: "Category"},
        //             { label: "Tag", value: "Tag"},
        //             { label: "Format", value: "Format"}
        //         ]
        //     }
        // ];
        this.optionsRelationTaxonomy = [];

        this.optionsRelationAppearance = [
            {
                label: "Multiple Values",
                options: [
                    { label: "Checkbox", value: "Checkbox"},
                    { label: "Multi Select", value: "Multi Select"}
                ]
            },
            {
                label: "Single Value",
                options: [
                    { label: "Radio Buttons", value: "Radio Buttons"},
                    { label: "Select", value: "Select"}
                ]
            },
           
        ]; 
    }

    componentDidMount () {
        this.getTaxonomyType();

        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermObject"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermObject"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermId"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyObject"] = [
                    {"termobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermObject"] }, 
                    {"termid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermId"]} 
                ];
                this.context.setDisplayComponents(this.context.displayComponents);
            }
        }
    }

    async getTaxonomyType() {
        var formData = new FormData();  
        formData.set('action', 'getPostTaxonomies');     
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                this.optionsRelationTaxonomy = response.data;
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
            (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length > 0) ?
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
                    {/* <label className="nopadding" for="taxonomy"><i className="fa fa-share-alt float-left ml-3 mr-3" aria-hidden="true"></i><b>Taxonomy </b></label><br></br> */}
                    <label className="nopadding" for="taxonomy"><i className="fa fa-share-alt float-left ml-3 mr-3" aria-hidden="true"></i><b>Taxonomy : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyLabel"] : "" } </b></label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex].taxonomyName, this.props.repeaterRepeaterIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterTaxonomyIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterTaxonomyIndex, 0, {"field_name": "taxonomy"}); 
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
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="taxonomylabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="taxonomylabel" 
                                name="taxonomylabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>  
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="taxonomyname"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                type="text" 
                                id="taxonomyname" 
                                name="taxonomyname" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="taxonomyrequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                            <input 
                                className="ml-1 mt-1" 
                                type="checkbox" 
                                id="taxonomyrequired" 
                                name="taxonomyrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyRequired"] = event.target.checked; 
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
                        <div className="col-md-12">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="taxonomyinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="taxonomyinstructions" 
                                    name="taxonomyinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Taxonomy</b></label>
                                <div className="col-md-8 nopadding">
                                    <Select 
                                    className="text-align-left select"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTaxonomy"]} 
                                    options={this.optionsRelationTaxonomy} 
                                    onChange={(value) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTaxonomy"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                    >
                                    </Select>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Return Value</b></label><br></br>
                                <input 
                                    type="radio" 
                                    className="mr-2 my-auto" 
                                    id="taxonomytermobject" 
                                    value="taxonomytermobject"
                                    //checked={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"]} 
                                    checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermObject"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermObject"] } 
                                    onClick={(event) => { 
                                                            if(event.target.checked){ 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermObject"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermId"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyObject"] = [
                                                                    { "termobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermObject"] }, 
                                                                    {"termid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermId"]} 
                                                                ];
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            } 
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                />
                                <label className="my-auto" for="taxonomytermobject">Term Object</label>
                                <input 
                                    type="radio" 
                                    className="ml-2 mr-2 my-auto" 
                                    id="taxonomytermid" 
                                    value="taxonomytermid"
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermId"]} 
                                    onClick={(event) => { 
                                                            if(event.target.checked){ 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermId"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermObject"] = false; 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyObject"] = [
                                                                    { "termobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermObject"] }, 
                                                                    {"termid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][this.props.repeaterRepeaterTaxonomyIndex]["taxonomyTermId"]} 
                                                                ];
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            } 
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                />
                                <label className="my-auto" for="taxonomytermid">Term ID</label>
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