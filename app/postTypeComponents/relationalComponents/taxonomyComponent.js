import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";
import { toast } from 'react-toastify';
import axios from 'axios';


export default class TaxonomyComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            taxonomyFieldData: JSON.parse(this.props.taxonomyFieldParams),  
            selectedOptions: [],
            customvalue: '',
        }   
    }

    checkSelectedOptions(field) {
        switch(this.state.taxonomyFieldData.appearance) {
            case 'Radio Buttons' :
                {
                    if(field['label'] === this.state.taxonomyFieldData.field_value) {
                        return true;
                    }else{
                    return false;
                    }
                }
            default :
                {
                    for(var i=0; i<this.state.taxonomyFieldData.field_value.length; i++) {
                        if(field.value === this.state.taxonomyFieldData.field_value[i].value) {
                            return true;
                        }
                    }
                    return false;
                }
        }        
    }

    removeCheckedValue(field) {
        for(var i=0; i<this.state.taxonomyFieldData.field_value.length; i++) {
            if(field.value === this.state.taxonomyFieldData.field_value[i].value) {
                this.state.taxonomyFieldData.field_value.splice(i,1);
            }
        }
        this.setState({taxonomyFieldData: this.state.taxonomyFieldData});
        this.checkSelectedOptions(field);
    }

    taxonomyCheckboxAppearance() {
       var returndata = <div className="border">
                    {this.state.taxonomyFieldData.field_params.map(
                        (field, index) => {
                            return (
                                <div className="form-control border-0">
                                    <input
                                        type='checkbox'
                                        id='taxonomy'
                                        name={this.state.taxonomyFieldData.field_name}
                                        value={JSON.stringify(this.state.taxonomyFieldData.field_value)} 
                                        checked = {this.checkSelectedOptions(field)}                  
                                        onChange={(event)=>{if(!event.target.checked) 
                                            {this.removeCheckedValue(field);} 
                                            else{
                                                this.state.taxonomyFieldData.field_value.push(field); 
                                                this.state.selectedOptions.push(field); 
                                                this.setState({selectedOptions: this.state.selectedOptions});
                                             }
                                            }}
                                    />
                                    <span>{field.label}</span>
                                </div>
                            );
                        })
                    }
                    {this.state.taxonomyFieldData.create_terms ? this.createCustomTaxonomyView() : ''}
                </div>
                return returndata;
    }

    taxonomyRadioAppearance() {
        var returndata = <div className = "border">
            {this.state.taxonomyFieldData.field_params.map(
                (field, index) => {
                    return(
                        <div className="form-control border-0">
                            <input
                            type='radio'
                            id='taxonomy'
                            name={this.state.taxonomyFieldData.field_name}
                            value={this.state.taxonomyFieldData.field_value}  
                            onClick={(event)=>{this.state.taxonomyFieldData.field_value = field['label']; this.setState({taxonomyFieldData: this.state.taxonomyFieldData}); }} 
                            checked = {
                                this.checkSelectedOptions(field)} 
                            />
                            <span>{field['label']}</span>
                        </div>
                    );
                })
            }
            {this.state.taxonomyFieldData.create_terms ? this.createCustomTaxonomyView() : ''}
        </div>
        return returndata;
    }

    taxonomySelectAppearance() {
        var set_multiselect = false;
        if(this.state.taxonomyFieldData.appearance == 'Multi Select')
            set_multiselect = true;
        var returndata = <div className = "border">
              <input type="hidden" id="select-hidden" name={this.state.taxonomyFieldData.field_name}  value={JSON.stringify(this.state.taxonomyFieldData.field_value)}></input>   
                            <Select
                            isMulti = {set_multiselect}
                            options={this.state.taxonomyFieldData.field_params}
                            value = {this.state.taxonomyFieldData.field_value}
                            className="basic-multi-select"
                            classNamePrefix="select"                          
                            onChange={(value)=>{this.state.taxonomyFieldData.field_value = value;
                                 this.setState({taxonomyFieldData: this.state.taxonomyFieldData}); }} 
                        />
                        {this.state.taxonomyFieldData.create_terms ? this.createCustomTaxonomyView() : ''}
        </div>
        return returndata;
    }

    createCustomTaxonomyView() {
        var returndata = 
            <div>
                <h6>{'Create Custom Term:'}</h6>
                <div className="d-flex">
            <input type = "text" id = 'customtaxonomy' name = 'customtaxonomy'
            value = {this.state.customvalue}
            onChange={(event)=>{this.state.customvalue = event.target.value; this.setState({customvalue: this.state.customvalue}); }} 
            ></input>
            <button style={{backgroundColor: "#00a699",color: "white",marginLeft: "20px"}} type = 'button' name = "createTaxonomy" 
            className="btn btn-dark"
            onClick = {(event) => this.createNewTerms(event)}>{'Add'}</button>
            </div>
            </div>
        return returndata;
    }

    async createNewTerms(event) {
        var formData = new FormData();
        formData.set('action', 'createCustomTaxonomy');
        formData.set('term_name', this.state.customvalue);
        formData.set('taxonomy_type',this.state.taxonomyFieldData.taxonomy_type);
        formData.set("securekey", window.smack_tools_engine_object.nonce);
        
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            if(response.status === 200) {
                toast.info(response.data.message);
                if(response.data.message == "Added") {
                    var field_option = {
                        label : this.state.customvalue,
                        value : response.data.term_data.term_id
                    }                      
                    this.state.taxonomyFieldData.field_params.push(field_option);
                    this.setState({taxonomyFieldData:this.state.taxonomyFieldData});
                    this.setState({customvalue:''});
                }
            }
        }
        catch(e) {
            console.log("Exception",e)
        }
    }

    render() {
        return(
            (this.state.taxonomyFieldData.field_pagetype === "post") ?
            <div className="mb-3" id="taxonomy">       
           <label style={{fontWeight: "bold"}} for="taxonomy">{this.state.taxonomyFieldData.field_label}{(this.state.taxonomyFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.taxonomyFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.taxonomyFieldData.field_label} value is required</div> : ""}
                {(this.state.taxonomyFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.taxonomyFieldData.field_instructions}</p> : ""}
                {(this.state.taxonomyFieldData.appearance == 'Radio Buttons') ? this.taxonomyRadioAppearance()
                :( (this.state.taxonomyFieldData.appearance == 'Select' || this.state.taxonomyFieldData.appearance == 'Multi Select') ? this.taxonomySelectAppearance()
                :
                this.taxonomyCheckboxAppearance())}              
            </div>
            :
            (this.state.taxonomyFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="taxonomy">{this.state.taxonomyFieldData.field_label}</th>
                    {(this.state.taxonomyFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.taxonomyFieldData.field_instructions}</p></td> : ""}
                    <td>
                        <input type="hidden" id="taxonomy-hidden" name={this.state.taxonomyFieldData.field_name}  value={(this.state.taxonomyFieldData.field_value.length > 0) ? JSON.stringify(this.state.taxonomyFieldData.field_value) : " "} ></input>
                        {(this.state.taxonomyFieldData.appearance == 'Radio Buttons') ? this.taxonomyRadioAppearance()
                        :( (this.state.taxonomyFieldData.appearance == 'Select' || this.state.taxonomyFieldData.appearance == 'Multi Select') ? this.taxonomySelectAppearance()
                        :
                        this.taxonomyCheckboxAppearance())}   
                    </td>
                </tr>
            </table>
            :
            (this.state.taxonomyFieldData.field_pagetype === "taxonomy") ?
            <div className="checkbox mb-3" id="taxonomy">
                <label style={{fontWeight: "bold"}} for="taxonomy">{this.state.taxonomyFieldData.field_label}</label>               
                {(this.state.taxonomyFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.taxonomyFieldData.field_instructions}</p> : ""}
                <div>
                <input type="hidden" id="taxonomy-hidden" name={this.state.taxonomyFieldData.field_name}  value={(this.state.taxonomyFieldData.field_value.length > 0) ? JSON.stringify(this.state.taxonomyFieldData.field_value) : " "} ></input>
                {(this.state.taxonomyFieldData.appearance == 'Radio Buttons') ? this.taxonomyRadioAppearance()
                :( (this.state.taxonomyFieldData.appearance == 'Select' || this.state.taxonomyFieldData.appearance == 'Multi Select') ? this.taxonomySelectAppearance()
                :
                this.taxonomyCheckboxAppearance())}
                </div>
            </div>
            :
            (this.state.taxonomyFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="taxonomy">{this.state.taxonomyFieldData.field_label}</th>                
                    {(this.state.taxonomyFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.taxonomyFieldData.field_instructions}</p> : ""}
                    <td> 
                        <input type="hidden" id="taxonomy-hidden" name={this.state.taxonomyFieldData.field_name}  value={(this.state.taxonomyFieldData.field_value.length > 0) ? JSON.stringify(this.state.taxonomyFieldData.field_value) : " "} ></input>
                        {(this.state.taxonomyFieldData.appearance == 'Radio Buttons') ? this.taxonomyRadioAppearance()
                        :( (this.state.taxonomyFieldData.appearance == 'Select' || this.state.taxonomyFieldData.appearance == 'Multi Select') ? this.taxonomySelectAppearance()
                        :
                        this.taxonomyCheckboxAppearance())}
                    </td>
                </tr>
            </table>
            :
            <div>

            </div>
        )
    }
}   