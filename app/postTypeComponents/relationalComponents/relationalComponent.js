import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";
import axios from 'axios';

export default class RelationalComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);        
        var post_val = JSON.parse(this.props.relationalPostValue);
        var taxo_val = JSON.parse(this.props.relationalTaxoValue);
        var filter_val = JSON.parse(this.props.relationalFilterValue);

        if (this.props.relationalrepeaterIndex !== undefined){
            if (Array.isArray(post_val)){
                if (post_val.length && typeof post_val[0][0] !== undefined){
                    post_val = JSON.parse(this.props.relationalPostValue)[this.props.relationalrepeaterIndex]
                }
            }

            if (Array.isArray(taxo_val)){
                if (taxo_val.length && typeof taxo_val[0][0] !== undefined){
                    taxo_val = JSON.parse(this.props.relationalTaxoValue)[this.props.relationalrepeaterIndex]
                }
            }

            if (Array.isArray(filter_val)){
                if (filter_val.length && typeof filter_val[0][0] !== undefined){
                    filter_val = JSON.parse(this.props.relationalFilterValue)[this.props.relationalrepeaterIndex]
                }
            }
        }
        else {
            post_val = JSON.parse(this.props.relationalPostValue).flat(Infinity);
            taxo_val = JSON.parse(this.props.relationalTaxoValue).flat(Infinity);
            filter_val = JSON.parse(this.props.relationalFilterValue).flat(Infinity);
        }

        this.state = {
            relationalFieldLabel: this.props.relationalFieldLabel,
            relationalFieldName: this.props.relationalFieldName,
            relationalFieldPostValue: post_val,
            relationalFieldTaxoValue: taxo_val,
            relationalFieldFilterValue: filter_val,
            relationalFieldOptions: JSON.parse(this.props.relationalFieldOptions), 
            relationalFieldTaxos: JSON.parse(this.props.relationalFieldTaxos),
            relationalFieldFilters: JSON.parse(this.props.relationalFieldFilters),
            relationalFieldInstructions: this.props.relationalFieldInstructions, 
            postTypeName : this.props.relationalFieldName.concat("_postType"),
            TaxonomyName : this.props.relationalFieldName.concat("_taxonomy"),
            FieldFilterName : this.props.relationalFieldName,
	        showMaximumAlertMessage: false,
            relationalFieldMaximumPosts: this.props.relationalFieldMaximumPosts,
            relationalFieldMinimumPosts: this.props.relationalFieldMinimumPosts,
            relationalFieldPageType: this.props.relationalFieldPageType,
            alert : false,
            warnMessage : ""
        }   
    }

    static getDerivedStateFromProps(props,state){        
        var postsize;
        postsize = parseInt(state.relationalFieldMinimumPosts);        
        if((state.relationalFieldFilterValue != null) &&
        (state.relationalFieldMinimumPosts >  state.relationalFieldFilterValue.length )) {            
            return{
                alert : true,
                warnMessage : state.relationalFieldLabel + ' have at least ' + state.relationalFieldMinimumPosts + 'in selections.'
            }
        }   
        else {            
            return{
                alert : false
            }
        }                 
    }

    async selectedPostType(postType) {
        if (postType != null){
            var formData = new FormData();
            formData.set('action', 'smack_posttype_based_filter');
            formData.set('post_type', postType.value);
            formData.set('taxo_type', this.state.relationalFieldTaxoValue.value);
            formData.set("securekey", window.smack_tools_engine_object.nonce);

            try {
                const response = await axios({
                    method: 'post',
                    url: ajaxurl,
                    data: formData,
                    config: { headers: { 'Content-Type': 'multipart/form-data' } }
                });
                
                if(response.status === 200) {
                    this.setState({relationalFieldFilters: response.data.post_fields});             
                }
            }
            catch (e) {
                console.log(e)
            }          
        }  
    }

    async selectedTaxoType(taxoType) {
        if (taxoType != null){
            var formData = new FormData();
            formData.set('action', 'smack_taxo_based_filter');
            formData.set('post_type',this.state.relationalFieldPostValue.value);
            formData.set('taxo_type', taxoType.value);
            formData.set("securekey", window.smack_tools_engine_object.nonce);

            try {
                const response = await axios({
                    method: 'post',
                    url: ajaxurl,
                    data: formData,
                    config: { headers: { 'Content-Type': 'multipart/form-data' } }
                });
                
                if(response.status === 200) {
                    this.setState({relationalFieldFilters: response.data.taxo_fields});             
                }
            }
            catch (e) {
                console.log(e)
            } 
        }           
    }

    render() {        
        return(
            (this.state.relationalFieldPageType === "post") ?
            <div className="tools-engine mb-3" style={{height:"auto"}} id="relationship">
               <label style={{fontWeight: "bold"}} for="select">{this.state.relationalFieldLabel}{(this.state.relationalFieldLabel.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.relationalFieldLabel.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.relationalFieldLabel.field_label} value is required</div> : ""}
               { (this.state.alert) ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.warnMessage} 
               {/*<input type="hidden" id="relational-validate-hidden" name='validate'  value = 'true'></input>*/}</div>: ""}            
                {(this.state.relationalFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.relationalFieldInstructions}</p> : ""}

		        { (this.state.showMaximumAlertMessage) ? <p style={{color: "red"}}>Maximum Posts reached ( {this.state.relationalFieldMaximumPosts} values)</p> : ""}

                    <div className="row pl-3">
                    <input type="hidden" id="relational-hidden" name={this.state.postTypeName}  value={JSON.stringify(this.state.relationalFieldPostValue)}></input>
                    <input type="hidden" id="relational-hidden" name={this.state.TaxonomyName}  value={JSON.stringify(this.state.relationalFieldTaxoValue)}></input>
                    <input type="hidden" id="relational-hidden" name={this.state.FieldFilterName}  value={JSON.stringify(this.state.relationalFieldFilterValue)}></input>   
                       
                        <Select
                            // name={this.state.relationalFieldName}
                            value={this.state.relationalFieldPostValue}
                            options={this.state.relationalFieldOptions}
                            isClearable = {true}
                            className="col-4" 
                            classNamePrefix="select"
                            placeholder="Select Post Type"
                            // onChange={(value)=>{this.setState({relationalFieldPostValue: value}); }}
                            onChange={(value)=> {this.setState({relationalFieldPostValue: value}); this.selectedPostType(value)}}
                        />
                        <Select
                        //    name={this.state.relationalFieldName}
                            value={this.state.relationalFieldTaxoValue}
                            options={this.state.relationalFieldTaxos}
                            isClearable = {true}
                            className="col-4"
                            classNamePrefix="select"
                            placeholder="Select Taxonomy"
                            onChange={(value)=>{this.setState({relationalFieldTaxoValue: value}); this.selectedTaxoType(value)}}
                        />
                        
                        <Select
                            // name={this.state.relationalFieldName}
                            //value={this.state.relationalFieldFilterValue}
                            options={this.state.relationalFieldFilters}
                            className="col-4" 
                            classNamePrefix="select"
                            isMulti = {true}
                            // menuIsOpen={true}
                            value={this.state.relationalFieldFilterValue}
                            maxMenuHeight={220}
                            //onChange={(value)=>{this.setState({relationalFieldFilterValue: value}); }}
				            onChange={(value)=>{
                                                if(this.state.relationalFieldMaximumPosts != 0) {
                                                    this.setState({relationalFieldFilterValue: (value === null) ? [] : (value.length <= this.state.relationalFieldMaximumPosts) ? value : this.state.relationalFieldFilterValue}); 
                                                    if(value.length <= this.state.relationalFieldMaximumPosts) { 
                                                        this.setState({showMaximumAlertMessage: false})
                                                    }else{ 
                                                        this.setState({showMaximumAlertMessage: true}) 
                                                    }
                                                }
                                                else{
                                                    this.setState({relationalFieldFilterValue: value});
                                                }
                                            }
                                        }
                        />
                    </div>
            </div>  
            :
            (this.state.relationalFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th className="" style={{fontWeight: "bold"}} for="select">{this.state.relationalFieldLabel}</th><br></br>  
                    {(this.state.relationalFieldInstructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.relationalFieldInstructions}</p></td> : ""}

                    { (this.state.showMaximumAlertMessage) ? <p style={{color: "red"}}>Maximum Posts reached ( {this.state.relationalFieldMaximumPosts} values)</p> : ""}
                    <td>
                        <table className="form-table table_relation_width" style={{height:"auto"}}> 
                            <tr>
                            <input type="hidden" id="relational-hidden" name={this.state.postTypeName}  value={JSON.stringify(this.state.relationalFieldPostValue)}></input>
                            <input type="hidden" id="relational-hidden" name={this.state.TaxonomyName}  value={JSON.stringify(this.state.relationalFieldTaxoValue)}></input>
                            <input type="hidden" id="relational-hidden" name={this.state.FieldFilterName}  value={JSON.stringify(this.state.relationalFieldFilterValue)}></input> 
                                
                                <td className="align-top pl-0">
                                    <Select
                                        //name={this.state.relationalFieldName}
                                        value={this.state.relationalFieldPostValue}
                                        options={this.state.relationalFieldOptions}    
                                        classNamePrefix="select"
                                        placeholder="Select Post Type"
                                        // onChange={(value)=>{this.setState({relationalFieldPostValue: value}); }}
                                        onChange={(value)=> {this.setState({relationalFieldPostValue: value}); this.selectedPostType(value)}}
                                    />
                                </td>
                                <td className="align-top pl-0 pr-0">
                                    <Select
                                    // name={this.state.relationalFieldName}
                                        value={this.state.relationalFieldTaxoValue}
                                        options={this.state.relationalFieldTaxos} 
                                        classNamePrefix="select"
                                        placeholder="Select Taxonomy"
                                        onChange={(value)=>{this.setState({relationalFieldTaxoValue: value}); this.selectedTaxoType(value)}}
                                    />
                                </td>
                                <td className="align-top pr-0 cram">
                                <Select
                                    //name={this.state.relationalFieldName}
                                    //value={this.state.relationalFieldFilterValue}
                                    options={this.state.relationalFieldFilters}
                                    
                                    classNamePrefix="select"
                                    isMulti = {true}
                                    // menuIsOpen={false}
                                    value={this.state.relationalFieldFilterValue}
                                    maxMenuHeight={220}
                                    //onChange={(value)=>{this.setState({relationalFieldFilterValue: value}); }}
                                    onChange={(value)=>{
                                                        if(this.state.relationalFieldMaximumPosts != 0) {
                                                            this.setState({relationalFieldFilterValue: (value === null) ? [] : (value.length <= this.state.relationalFieldMaximumPosts) ? value : this.state.relationalFieldFilterValue}); 
                                                            if(value.length <= this.state.relationalFieldMaximumPosts) { 
                                                                this.setState({showMaximumAlertMessage: false})
                                                            }else{ 
                                                                this.setState({showMaximumAlertMessage: true}) 
                                                            }
                                                        }
                                                        else{
                                                            this.setState({relationalFieldFilterValue: value});
                                                        }
                                                    }
                                                }
                                />
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>  
            :
            (this.state.relationalFieldPageType === "taxonomy") ?
            <div className="tools-engine mb-3" style={{height:"auto"}} id="relationship">
                <label style={{fontWeight: "bold"}} for="select">{this.state.relationalFieldLabel}</label>  
                {(this.state.relationalFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.relationalFieldInstructions}</p> : ""}

		        { (this.state.showMaximumAlertMessage) ? <p style={{color: "red"}}>Maximum Posts reached ( {this.state.relationalFieldMaximumPosts} values)</p> : ""}

                    <div className="row" style={{marginLeft:"0px",width:"100%"}}>
                    <input type="hidden" id="relational-hidden" name={this.state.postTypeName}  value={JSON.stringify(this.state.relationalFieldPostValue)}></input>
                    <input type="hidden" id="relational-hidden" name={this.state.TaxonomyName}  value={JSON.stringify(this.state.relationalFieldTaxoValue)}></input>
                    <input type="hidden" id="relational-hidden" name={this.state.FieldFilterName}  value={JSON.stringify(this.state.relationalFieldFilterValue)}></input> 
                       
                        <Select
                            //name={this.state.relationalFieldName}
                            value={this.state.relationalFieldPostValue}
                            options={this.state.relationalFieldOptions}
                            className="col-4" 
                            classNamePrefix="select"
                            placeholder="Select Post Type"
                            // onChange={(value)=>{this.setState({relationalFieldPostValue: value}); }}
                            onChange={(value)=> {this.setState({relationalFieldPostValue: value}); this.selectedPostType(value)}}
                        />

                        <Select
                           // name={this.state.relationalFieldName}
                            value={this.state.relationalFieldTaxoValue}
                            options={this.state.relationalFieldTaxos}
                            className="col-4"
                            classNamePrefix="select"
                            placeholder="Select Taxonomy"
                            onChange={(value)=>{this.setState({relationalFieldTaxoValue: value}); this.selectedTaxoType(value)}}
                        />
                         
                        <Select
                            //name={this.state.relationalFieldName}
                            //value={this.state.relationalFieldFilterValue}
                            options={this.state.relationalFieldFilters}
                            className="col-4" 
                            classNamePrefix="select"
                            isMulti = {true}
                            // menuIsOpen={true}
                            value={this.state.relationalFieldFilterValue}
                            maxMenuHeight={220}
                            //onChange={(value)=>{this.setState({relationalFieldFilterValue: value}); }}
				            onChange={(value)=>{
                                                if(this.state.relationalFieldMaximumPosts != 0) {
                                                    this.setState({relationalFieldFilterValue: (value === null) ? [] : (value.length <= this.state.relationalFieldMaximumPosts) ? value : this.state.relationalFieldFilterValue}); 
                                                    if(value.length <= this.state.relationalFieldMaximumPosts) { 
                                                        this.setState({showMaximumAlertMessage: false})
                                                    }else{ 
                                                        this.setState({showMaximumAlertMessage: true}) 
                                                    }
                                                }
                                                else{
                                                    this.setState({relationalFieldFilterValue: value});
                                                }
                                            }
                                        }
                        />
                    </div>
            </div> 
            :
            (this.state.relationalFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th className="align-middle" style={{fontWeight: "bold"}} for="select">{this.state.relationalFieldLabel}</th><br></br>  
                    {(this.state.relationalFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.relationalFieldInstructions}</p> : ""}

                    { (this.state.showMaximumAlertMessage) ? <p style={{color: "red"}}>Maximum Posts reached ( {this.state.relationalFieldMaximumPosts} values)</p> : ""}
                    <td>
                        <table className="form-table" style={{height:"auto"}}> 
                            <tr>
                            <input type="hidden" id="relational-hidden" name={this.state.postTypeName}  value={JSON.stringify(this.state.relationalFieldPostValue)}></input>
                            <input type="hidden" id="relational-hidden" name={this.state.TaxonomyName}  value={JSON.stringify(this.state.relationalFieldTaxoValue)}></input>
                            <input type="hidden" id="relational-hidden" name={this.state.FieldFilterName}  value={JSON.stringify(this.state.relationalFieldFilterValue)}></input> 
                                
                                <td className="align-top pl-0">
                                <Select
                                    //name={this.state.relationalFieldName}
                                    value={this.state.relationalFieldPostValue}
                                    options={this.state.relationalFieldOptions}
                                    
                                    classNamePrefix="select"
                                    // onChange={(value)=>{this.setState({relationalFieldPostValue: value}); }}
                                    onChange={(value)=> {this.setState({relationalFieldPostValue: value}); this.selectedPostType(value)}}
                                />
                                
                                </td>
                                <td className="align-top pl-0 pr-0">
                                <Select
                                // name={this.state.relationalFieldName}
                                    value={this.state.relationalFieldTaxoValue}
                                    options={this.state.relationalFieldTaxos}
                                    
                                    classNamePrefix="select"
                                    onChange={(value)=>{this.setState({relationalFieldTaxoValue: value}); this.selectedTaxoType(value)}}
                                />
                                </td>
                
                                <td className="align-top pr-0">
                                <Select
                                    //name={this.state.relationalFieldName}
                                    //value={this.state.relationalFieldFilterValue}
                                    options={this.state.relationalFieldFilters}
                                    
                                    classNamePrefix="select"
                                    isMulti = {true}
                                    // menuIsOpen={true}
                                    value={this.state.relationalFieldFilterValue}
                                    maxMenuHeight={220}
                                    //onChange={(value)=>{this.setState({relationalFieldFilterValue: value}); }}
                                    onChange={(value)=>{
                                                        if(this.state.relationalFieldMaximumPosts != 0) {
                                                            this.setState({relationalFieldFilterValue: (value === null) ? [] : (value.length <= this.state.relationalFieldMaximumPosts) ? value : this.state.relationalFieldFilterValue}); 
                                                            if(value.length <= this.state.relationalFieldMaximumPosts) { 
                                                                this.setState({showMaximumAlertMessage: false})
                                                            }else{ 
                                                                this.setState({showMaximumAlertMessage: true}) 
                                                            }
                                                        }
                                                        else{
                                                            this.setState({relationalFieldFilterValue: value});
                                                        }
                                                    }
                                                }
                                />
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table> 
            :
            <div>

            </div>               
                   
        )
    }
}