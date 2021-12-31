import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";
import axios from 'axios';

export default class RelationalComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        var relational_val = JSON.parse(this.props.relationalFieldValue);
        if(Array.isArray(relational_val)){
        if(relational_val.length && typeof relational_val[0][0] !== "undefined"){
            if(this.props.relationalrepeaterIndex !== undefined){
                relational_val = relational_val[this.props.relationalrepeaterIndex];
            }
        }
    }
        this.state = {
            relationalFieldLabel: this.props.relationalFieldLabel,
            relationalFieldName: this.props.relationalFieldName,
            relationalFieldFilterValue: relational_val,
            relationalFieldOptions: JSON.parse(this.props.relationalFieldOptions), 
            relationalFieldTaxos: JSON.parse(this.props.relationalFieldTaxos),
            relationalFieldFilters: JSON.parse(this.props.relationalFieldFilters),
            relationalFieldTaxoValue: [],
            relationalFieldPostValue: [],
            relationalFieldInstructions: this.props.relationalFieldInstructions, 
           // relationalFieldFilterValue: [{"label": "jiko", "value": "36860"}]

	        showMaximumAlertMessage: false,
            relationalFieldMaximumPosts: this.props.relationalFieldMaximumPosts,
            relationalFieldPageType: this.props.relationalFieldPageType,
        }   
    }

    async selectedPostType(postType) {
        console.log("postType", postType.value);
        console.log("taxoType", this.state.relationalFieldTaxoValue.value);
        var formData = new FormData();
        formData.set('action', 'smack_posttype_based_filter');
        formData.set('post_type', postType.value);
        formData.set('taxo_type', this.state.relationalFieldTaxoValue.value);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Ajax Response", response.data.post_fields); 
                this.setState({relationalFieldFilters: response.data.post_fields});             
            }
        }
        catch (e) {
            console.log(e)
        }            
    }

    async selectedTaxoType(taxoType) {
        var formData = new FormData();
        formData.set('action', 'smack_taxo_based_filter');
        formData.set('post_type',this.state.relationalFieldPostValue.value);
        formData.set('taxo_type', taxoType.value);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Ajax Response", response.data.taxo_fields); 
                this.setState({relationalFieldFilters: response.data.taxo_fields});             
            }
        }
        catch (e) {
            console.log(e)
        }            
    }

    render() {
    
        return(
            (this.state.relationalFieldPageType === "post") ?
            <div className="tools-engine mb-3" style={{height:"auto"}} id="relationship">
               <label style={{fontWeight: "bold"}} for="select">{this.state.relationalFieldLabel}{(this.state.relationalFieldLabel.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.relationalFieldLabel.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.relationalFieldLabel.field_label} value is required</div> : ""}
                {(this.state.relationalFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.relationalFieldInstructions}</p> : ""}

		        { (this.state.showMaximumAlertMessage) ? <p style={{color: "red"}}>Maximum Posts reached ( {this.state.relationalFieldMaximumPosts} values)</p> : ""}

                    <div className="row pl-3">
                    <input type="hidden" id="relational-hidden" name={this.state.relationalFieldName}  value={JSON.stringify(this.state.relationalFieldFilterValue)}></input>   
                       
                        <Select
                            //name={this.state.relationalFieldName}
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
                           // name={this.state.relationalFieldName}
                            value={this.state.relationalFieldTaxoValue}
                            options={this.state.relationalFieldTaxos}
                            isClearable = {true}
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
            (this.state.relationalFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th className="" style={{fontWeight: "bold"}} for="select">{this.state.relationalFieldLabel}</th><br></br>  
                    {(this.state.relationalFieldInstructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.relationalFieldInstructions}</p></td> : ""}

                    { (this.state.showMaximumAlertMessage) ? <p style={{color: "red"}}>Maximum Posts reached ( {this.state.relationalFieldMaximumPosts} values)</p> : ""}
                    <td>
                        <table className="form-table table_relation_width" style={{height:"auto"}}> 
                            <tr>
                            <input type="hidden" id="relational-hidden" name={this.state.relationalFieldName}  value={JSON.stringify(this.state.relationalFieldFilterValue)}></input>   
                                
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

                    <div className="row" style={{marginLeft:"0px"}}>
                    <input type="hidden" id="relational-hidden" name={this.state.relationalFieldName}  value={JSON.stringify(this.state.relationalFieldFilterValue)}></input>   
                       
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
                            <input type="hidden" id="relational-hidden" name={this.state.relationalFieldName}  value={JSON.stringify(this.state.relationalFieldFilterValue)}></input>   
                                
                                <td className="align-top pl-0">
                                <Select
                                // name={this.state.relationalFieldName}
                                    value={this.state.relationalFieldTaxoValue}
                                    options={this.state.relationalFieldTaxos}
                                    
                                    classNamePrefix="select"
                                    onChange={(value)=>{this.setState({relationalFieldTaxoValue: value}); this.selectedTaxoType(value)}}
                                />
                                </td>
                                <td className="align-top pl-0 pr-0">
                                <Select
                                    //name={this.state.relationalFieldName}
                                    value={this.state.relationalFieldPostValue}
                                    options={this.state.relationalFieldOptions}
                                    
                                    classNamePrefix="select"
                                    // onChange={(value)=>{this.setState({relationalFieldPostValue: value}); }}
                                    onChange={(value)=> {this.setState({relationalFieldPostValue: value}); this.selectedPostType(value)}}
                                />
                                </td>
                
                                <td className="align-top pr-0">
                                <Select
                                    //name={this.state.relationalFieldName}
                                    //value={this.state.relationalFieldFilterValue}
                                    options={this.state.relationalFieldFilters}
                                    
                                    classNamePrefix="select"
                                    isMulti = {true}
                                    menuIsOpen={true}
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