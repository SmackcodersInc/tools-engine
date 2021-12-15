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
            deletedCustomFieldStatus: false,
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
        if(this.context.displayComponents[this.props.taxonomyIndex] !== undefined) { 
            if(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] == undefined){
                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] = true; 
                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"] = false; 
                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyObject"] = [
                    {"termobject": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] }, 
                    {"termid": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
                ];
            }
            if(this.context.displayComponents[this.props.taxonomyIndex]['taxonomyAppearance'] == undefined) {
                this.context.displayComponents[this.props.taxonomyIndex]['taxonomyAppearance'] = 
                    { label: "Checkbox", value: "Checkbox"}; 
            }
            this.context.setDisplayComponents(this.context.displayComponents);
        }
        else if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) {
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermObject"] == undefined){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermObject"] = true; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermId"] = false; 
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyObject"] = [
                    {"termobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermObject"] }, 
                    {"termid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermId"]} 
                ];
            }
            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]['taxonomyAppearance'] == undefined) {
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]['taxonomyAppearance'] = 
                    { label: "Checkbox", value: "Checkbox"};
            }
            this.context.setDisplayComponents(this.context.displayComponents);
        }
        else if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) {
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermObject"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermObject"] = true; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermId"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyObject"] = [
                    {"termobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermObject"] }, 
                    {"termid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermId"]} 
                ];
            }
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]['taxonomyAppearance'] == undefined) {
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]['taxonomyAppearance'] = 
                    { label: "Checkbox", value: "Checkbox"};            }
            this.context.setDisplayComponents(this.context.displayComponents);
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
            (this.context.displayComponents[this.props.taxonomyIndex] !== undefined)  ?  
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
                        {/* <label className="nopadding" for="taxonomy"><i className="fa fa-share-alt float-left ml-3 mr-3" aria-hidden="true"></i>Taxonomy </label><br></br> */}
                        <label className="nopadding" for="taxonomy"><i className="fa fa-share-alt float-left ml-3 mr-3" aria-hidden="true"></i>Taxonomy : {(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLabel"] !== undefined) ? this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLabel"] : "" } </label><br></br>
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
                                                    this.deleteCustomFields(this.context.displayComponents[this.props.taxonomyIndex].field_index, this.context.displayComponents[this.props.taxonomyIndex].taxonomyName);
                                                    this.context.displayComponents.splice(this.props.taxonomyIndex, 1); 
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
                                                    (this.state.showTaxonomyComponentFields) ? 
                                                        this.setState({showTaxonomyComponentFields: false}) : 
                                                        this.setState({showTaxonomyComponentFields: true})
                                                }
                                    } 
                        ></i> */}
                        {(this.context.displayComponents[this.props.taxonomyIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltaxonomy = this.context.displayComponents[this.props.taxonomyIndex].taxonomyLabel;
                                                if(this.context.displayComponents[this.props.taxonomyIndex].taxonomytLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.taxonomyIndex].taxonomyLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltaxonomy.replace(labeltaxonomy.slice(labeltaxonomy.indexOf('copy'),labeltaxonomy.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.taxonomyIndex + 1, 0, {"field_name": "taxonomy",
                                                "field_index" : `taxonomy${this.props.taxonomyIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.taxonomyIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "taxonomyLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.taxonomyIndex].cloneIndex
                                                : this.context.displayComponents[this.props.taxonomyIndex].taxonomyLabel+'copy'+ this.context.displayComponents[this.props.taxonomyIndex].cloneIndex,
                                                "taxonomyName" : this.context.displayComponents[this.props.taxonomyIndex].taxonomyName,
                                                "taxonomyInstructions": this.context.displayComponents[this.props.taxonomyIndex].taxonomyInstructions,
                                                "taxonomyRequired" : this.context.displayComponents[this.props.taxonomyIndex].taxonomyRequired,
                                                "taxonomyTaxonomy" : this.context.displayComponents[this.props.taxonomyIndex].taxonomyTaxonomy,
                                                "taxonomyAppearance" : this.context.displayComponents[this.props.taxonomyIndex].taxonomyAppearance,
                                                "taxonomyCreateTerms" : this.context.displayComponents[this.props.taxonomyIndex].taxonomyCreateTerms,
                                                "taxonomyObject": this.context.displayComponents[this.props.taxonomyIndex].taxonomyObject,
                                                "taxonomyTermObject": this.context.displayComponents[this.props.taxonomyIndex].taxonomyTermObject,
                                                "taxonomyTermId": this.context.displayComponents[this.props.taxonomyIndex].taxonomyTermId
                                            }); 
                                            this.context.displayComponents[this.props.taxonomyIndex].cloneIndex++ ;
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
                        id="taxonomy" 
                        name="taxonomy" 
                        style={{display: (this.state.showTaxonomyComponentFields) ? "none" : "block"}} 
                    />
                    
                    {(this.state.showTaxonomyComponentFields) ? */}
                    {(this.state.showSmartView) ?
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="taxonomylabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="taxonomylabel" 
                                    name="taxonomylabel" 
                                    value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>  
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="taxonomyname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="taxonomyname" 
                                    name="taxonomyname" 
                                    value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.taxonomyIndex]["taxonomyName"]);
                                        if(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyName"] === "" || this.context.displayComponents[this.props.taxonomyIndex]["taxonomyName"] === undefined) {
                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyName"] = this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="taxonomyrequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="ml-1 mt-1" 
                                    type="checkbox" 
                                    id="taxonomyrequired" 
                                    name="taxonomyrequired" 
                                    checked={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.taxonomyIndex]["taxonomyRequired"] = event.target.checked; 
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
                                    <label for="taxonomyinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="taxonomyinstructions" 
                                        name="taxonomyinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.taxonomyIndex]["taxonomyInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Taxonomy</label>
                                    <div className="col-md-8 nopadding">
                                        <Select 
                                        className="text-align-left select"
                                        value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTaxonomy"]} 
                                        options={this.optionsRelationTaxonomy} 
                                        onChange={(value) => {
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTaxonomy"] = value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                        >
                                        </Select>
                                    </div>
                                </div>
                                 <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Appearance</label>
                                    <Select 
                                        className="col-md-8"
                                        value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAppearance"]} 
                                        options={this.optionsRelationAppearance} 
                                        onChange={(value) => { 
                                                                this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAppearance"] = value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                }
                                    ></Select>   
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Create Terms</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                checked={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyCreateTerms"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyCreateTerms"] = event.target.checked;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    if(event.target.checked){
                                                                        this.setState({createTermsRelation: "Yes"}); 
                                                                    } 
                                                                    else {
                                                                        this.setState({createTermsRelation: "No"}); 
                                                                    } 
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.createTermsRelation == "yes") ? "left" : "",paddingLeft:(this.state.createTermsRelation == "yes") ? "4px" : "37px"}}>{this.state.createTermsRelation}</span>
                                        </label>
                                    </div> 
                                </div>
                             {/*   <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Save Terms</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomySaveTerms"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomySaveTerms"] = event.target.checked; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    if(event.target.checked){
                                                                        this.setState({saveTermsRelation: "yes"}); 
                                                                    } else {
                                                                        this.setState({saveTermsRelation: "no"}); 
                                                                    } 
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.saveTermsRelation == "yes") ? "left" : "right"}}>{this.state.saveTermsRelation}</span>  
                                        </label>
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Load Terms</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLoadTerms"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyLoadTerms"] = event.target.checked;
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    if(event.target.checked){
                                                                        this.setState({loadTermsRelation: "yes"}); 
                                                                    } else {
                                                                        this.setState({loadTermsRelation: "no"}); 
                                                                    } 
                                                                }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.loadTermsRelation == "yes") ? "left" : "right"}}>{this.state.loadTermsRelation}</span>
                                        </label>
                                    </div>
                                </div> */}
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto" 
                                        id="taxonomytermobject" 
                                        value="taxonomytermobject"
                                        //checked={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"]} 
                                        checked={(this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] == undefined) ? true : this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked){ 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"] = false; 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyObject"] = [
                                                                        { "termobject": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] }, 
                                                                        {"termid": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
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
                                        checked={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
                                        onClick={(event) => { 
                                                                if(event.target.checked){ 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] = false; 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyObject"] = [
                                                                        { "termobject": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"] }, 
                                                                        {"termid": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermId"]} 
                                                                    ];
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                } 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                    />
                                    <label className="my-auto" for="taxonomytermid">Term ID</label>
                                </div>
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Conditional Logic</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox" 
                                                value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyConditionalLogic"]}
                                                onClick={(event)=>{
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyConditionalLogic"] = event.target.checked;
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
                                                id="taxonomyareawrapperattributeswidth" 
                                                name="taxonomyareawrapperattributeswidth" 
                                                value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"] =event.target.value;
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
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
                                                id="taxonomyareawrapperattributesclass" 
                                                name="taxonomyareawrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"] = event.target.value;
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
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
                                                id="taxonomyareawrapperattributesid" 
                                                name="taxonomyareawrapperattributesid" 
                                                value={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"] =event.target.value; 
                                                                    this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.taxonomyIndex]["taxonomyAreaWrapperAttributesId"]}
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
                                                        (this.state.showTaxonomyComponentFields) ? 
                                                            this.setState({showTaxonomyComponentFields: false}) : 
                                                            this.setState({showTaxonomyComponentFields: true}); 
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
                        {/* <label className="nopadding" for="taxonomy"><i className="fa fa-share-alt float-left ml-3 mr-3" aria-hidden="true"></i>Taxonomy </label><br></br> */}
                        <label className="nopadding" for="taxonomy"><i className="fa fa-share-alt float-left ml-3 mr-3" aria-hidden="true"></i>Taxonomy : {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyLabel"] : "" } </label><br></br>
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
                                                    this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyName, this.props.groupFieldIndex);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupTaxonomyIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        ></i>
                        {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].flagclone === false)  ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                var setlabelname = false;
                                var alterlabel;
                                var labeltaxonomy = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyLabel;
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyLabel !== undefined){
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyLabel.indexOf('copy') != -1){
                                        setlabelname = true;
                                        alterlabel = labeltaxonomy.replace(labeltaxonomy.slice(labeltaxonomy.indexOf('copy'),labeltaxonomy.length),'');
                                    }
                                    else{
                                        setlabelname = false;
                                    }
                                }
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupTaxonomyIndex + 1, 0, {"field_name": "taxonomy",
                                                    "field_index" : `taxonomy${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]+1}-${this.makeid(5)}`,
                                                    "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].cloneIndex + 1 ,
                                                    "flagclone" : true,
                                                    "taxonomyLabel" : setlabelname ? 
                                                        alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].cloneIndex
                                                    : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyLabel+'copy'+
                                                     this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].cloneIndex,
                                                    "taxonomyName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyName,
                                                    "taxonomyInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyInstructions,
                                                    "taxonomyCreateTerms" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyCreateTerms,
                                                    "taxonomyAppearance" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyAppearance,
                                                    "taxonomyObject" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyObject,
                                                    "taxonomyTaxonomy" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyTaxonomy,
                                                    "taxonomyTermId" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyTermId,
                                                    "taxonomyTermObject" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].taxonomyTermObject,}); 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex].cloneIndex++ ;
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="taxonomylabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="taxonomylabel" 
                                    name="taxonomylabel" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>  
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="taxonomyname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="taxonomyname" 
                                    name="taxonomyname" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyName"]);
                                        if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyName"] === undefined) {
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="taxonomyrequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="ml-1 mt-1" 
                                    type="checkbox" 
                                    id="taxonomyrequired" 
                                    name="taxonomyrequired" 
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyRequired"] = event.target.checked; 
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
                                    <label for="taxonomyinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="taxonomyinstructions" 
                                        name="taxonomyinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Taxonomy</label>
                                    <div className="col-md-8 nopadding">
                                        <Select 
                                        className="text-align-left select"
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTaxonomy"]} 
                                        options={this.optionsRelationTaxonomy} 
                                        onChange={(value) => {
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTaxonomy"] = value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                        >
                                        </Select>
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Appearance</label>
                                    <Select 
                                        className="col-md-8"
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyAppearance"]} 
                                        options={this.optionsRelationAppearance} 
                                        onChange={(value) => { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyAppearance"] = value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                }
                                    ></Select>   
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto" 
                                        id="taxonomytermobject" 
                                        value="taxonomytermobject"
                                        //checked={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"]} 
                                        checked={(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermObject"] == undefined) ? true : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermObject"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked){ 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermObject"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermId"] = false; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyObject"] = [
                                                                        { "termobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermObject"] }, 
                                                                        {"termid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermId"]} 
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
                                        checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermId"]} 
                                        onClick={(event) => { 
                                                                if(event.target.checked){ 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermId"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermObject"] = false; 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyObject"] = [
                                                                        { "termobject": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermObject"] }, 
                                                                        {"termid": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTaxonomyIndex]["taxonomyTermId"]} 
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
                        {/* <label className="nopadding" for="taxonomy"><i className="fa fa-share-alt float-left ml-3 mr-3" aria-hidden="true"></i>Taxonomy </label><br></br> */}
                        <label className="nopadding" for="taxonomy"><i className="fa fa-share-alt float-left ml-3 mr-3" aria-hidden="true"></i>Taxonomy : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyLabel"] : "" } </label><br></br>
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
                                                    this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex].taxonomyName, this.props.repeaterFieldIndex);
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterTaxonomyIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        ></i>
                        {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["flagclone"] === false)
                        ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterTaxonomyIndex, 0, {"field_name": "taxonomy"}); 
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="taxonomylabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="taxonomylabel" 
                                    name="taxonomylabel" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>  
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="taxonomyname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="taxonomyname" 
                                    name="taxonomyname" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyName"]);
                                        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyName"] === undefined) {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="taxonomyrequired" className="col-md-4 text-left ml-3 my-auto">Mandatory</label>
                                <input 
                                    className="ml-1 mt-1" 
                                    type="checkbox" 
                                    id="taxonomyrequired" 
                                    name="taxonomyrequired" 
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyRequired"] = event.target.checked; 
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
                                    <label for="taxonomyinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="taxonomyinstructions" 
                                        name="taxonomyinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Taxonomy</label>
                                    <div className="col-md-8 nopadding">
                                        <Select 
                                        className="text-align-left select"
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTaxonomy"]} 
                                        options={this.optionsRelationTaxonomy} 
                                        onChange={(value) => {
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTaxonomy"] = value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                        >
                                        </Select>
                                    </div>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Appearance</label>
                                    <Select 
                                        className="col-md-8"
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyAppearance"]} 
                                        options={this.optionsRelationAppearance} 
                                        onChange={(value) => { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyAppearance"] = value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                }
                                    ></Select>   
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                    <input 
                                        type="radio" 
                                        className="mr-2 my-auto" 
                                        id="taxonomytermobject" 
                                        value="taxonomytermobject"
                                        //checked={this.context.displayComponents[this.props.taxonomyIndex]["taxonomyTermObject"]} 
                                        checked={(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermObject"] == undefined) ? true : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermObject"] } 
                                        onClick={(event) => { 
                                                                if(event.target.checked){ 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermObject"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermId"] = false; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyObject"] = [
                                                                        { "termobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermObject"] }, 
                                                                        {"termid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermId"]} 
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
                                        checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermId"]} 
                                        onClick={(event) => { 
                                                                if(event.target.checked){ 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermId"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermObject"] = false; 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyObject"] = [
                                                                        { "termobject": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermObject"] }, 
                                                                        {"termid": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTaxonomyIndex]["taxonomyTermId"]} 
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