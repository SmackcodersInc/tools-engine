import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";


export default class TaxonomyComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            taxonomyFieldData: JSON.parse(this.props.taxonomyFieldParams),  
            selectedOptions: [],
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
                                    <label>{field.label}</label>
                                </div>
                            );
                        })
                    }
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
                            <label>{field['label']}</label>
                        </div>
                    );
                })
            }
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
        </div>
        return returndata;
    }

    render() {
        return(
            (this.state.taxonomyFieldData.field_pagetype === "post") ?
            <div className="mb-3" id="taxonomy">
                <label style={{fontWeight: "bold"}} for="taxonomy">{this.state.taxonomyFieldData.field_label}</label><br></br>                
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
                    {(this.state.taxonomyFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.taxonomyFieldData.field_instructions}</p> : ""}
                    <td>
                        <input type="hidden" id="taxonomy-hidden" name={this.state.taxonomyFieldData.field_name}  value={(this.state.taxonomyFieldData.field_value.length > 0) ? JSON.stringify(this.state.taxonomyFieldData.field_value) : " "} ></input>
                            {this.state.taxonomyFieldData.field_params.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='checkbox'
                                                id='taxonomy'
                                                name={this.state.taxonomyFieldData.field_name}
                                                value={JSON.stringify(this.state.taxonomyFieldData.field_value)} 
                                                checked = {this.checkSelectedOptions(field)}                  
                                                onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.taxonomyFieldData.field_value.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
                                            />
                                            <label>{field.label}</label>
                                        </div>
                                    );
                                })
                            }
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
                
                    {this.state.taxonomyFieldData.field_params.map(
                        (field, index) => {
                            
                            return (
                                <>
                                    <input
                                        type='checkbox'
                                        id='taxonomy'
                                        name={this.state.taxonomyFieldData.field_name}
                                        value={JSON.stringify(this.state.taxonomyFieldData.field_value)} 
                                        checked = {this.checkSelectedOptions(field)}                  
                                        onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.taxonomyFieldData.field_value.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
                                    />
                                    <span>{field.label}</span><br></br>
                                </>
                            );
                        })
                    }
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
                            {this.state.taxonomyFieldData.field_params.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='checkbox'
                                                id='taxonomy'
                                                name={this.state.taxonomyFieldData.field_name}
                                                value={JSON.stringify(this.state.taxonomyFieldData.field_value)} 
                                                checked = {this.checkSelectedOptions(field)}                  
                                                onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.taxonomyFieldData.field_value.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
                                            />
                                            <label>{field.label}</label>
                                        </div>
                                    );
                                })
                            }
                    </td>
                </tr>
            </table>
            :
            <div>

            </div>
        )
    }
}