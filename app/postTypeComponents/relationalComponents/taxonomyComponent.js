import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class TaxonomyComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            taxonomyFieldData: JSON.parse(this.props.taxonomyFieldParams),  
            selectedOptions: [],
        }   
    }

    componentDidUpdate(prevProps){
        if (prevProps.taxonomyFieldParams !== this.props.taxonomyFieldParams) {
            this.setState({taxonomyFieldData: JSON.parse(this.props.taxonomyFieldParams)})
        }
    }

    checkSelectedOptions(field) {
        for(var i=0; i<this.state.taxonomyFieldData.field_value.length; i++) {
            if(field.id === this.state.taxonomyFieldData.field_value[i].id) {
                return true;
            }
        }
        return false;
    }

    removeCheckedValue(field) {
        for(var i=0; i<this.state.taxonomyFieldData.field_value.length; i++) {
            if(field.id === this.state.taxonomyFieldData.field_value[i].id) {
                this.state.taxonomyFieldData.field_value.splice(i,1);
            }
        }
        this.setState({taxonomyFieldData: this.state.taxonomyFieldData});
        this.checkSelectedOptions(field);
    }

    render() {
        {console.log("Inside checkbox Field")}

        return(
            (this.state.taxonomyFieldData.field_pagetype === "post") ?
            <div className="mb-3" id="taxonomy">
                <label style={{fontWeight: "bold"}} for="taxonomy">{this.state.taxonomyFieldData.field_label}</label><br></br>                
                {(this.state.taxonomyFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.taxonomyFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="taxonomy-hidden" name={this.state.taxonomyFieldData.field_name}  value={(this.state.taxonomyFieldData.field_value.length > 0) ? JSON.stringify(this.state.taxonomyFieldData.field_value) : " "} ></input>
                <div className="border">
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
                                        onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.taxonomyFieldData.field_value.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
                                    />
                                    <label>{field.label}</label>
                                </div>
                            );
                        })
                    }
                </div>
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