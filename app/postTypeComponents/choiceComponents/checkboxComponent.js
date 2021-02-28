import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class CheckboxComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            selectedOptions: [],
            checkboxFieldData: JSON.parse(this.props.checkboxFieldParams),
        }   
    }

    componentDidUpdate(prevProps){
        if (prevProps.checkboxFieldParams !== this.props.checkboxFieldParams) {
            this.setState({checkboxFieldData: JSON.parse(this.props.checkboxFieldParams)})
        }
    }
    
    checkSelectedOptions(field) {
        console.log("Checkbox valuess", this.state.checkboxFieldData.field_value);
        for(var i=0; i<this.state.checkboxFieldData.field_value.length; i++) {
            if(field === this.state.checkboxFieldData.field_value[i]) {
                return true;
            }
        }
        return false;
    }

    removeCheckedValue(field) {
        for(var i=0; i<this.state.checkboxFieldData.field_value.length; i++) {
            if(field === this.state.checkboxFieldData.field_value[i]) {
                this.state.checkboxFieldData.field_value.splice(i,1);
            }
        }
        //this.setState({checkboxFieldValue: this.state.checkboxFieldData.field_value});

        this.setState({checkboxFieldData: this.state.checkboxFieldData});
        this.checkSelectedOptions(field);
    }

    render() {
        {console.log("Inside checkbox Field")}
        return(
            (this.state.checkboxFieldData.field_pagetype === "post") ?
            <div className="checkbox mb-3" id="checkbox">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldData.field_label}</label><br></br>                
                {(this.state.checkboxFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldData.field_name}  value={(this.state.checkboxFieldData.field_value.length > 0) ? JSON.stringify(this.state.checkboxFieldData.field_value) : " "} ></input>

                <div className={`${(this.state.checkboxFieldData.field_layout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                    {this.state.checkboxFieldData.field_params.map(
                        (field, index) => {
                            
                            return (
                                <div>
                                    <input
                                        type='checkbox'
                                        id='checkbox'
                                        style= {{marginLeft: (this.state.checkboxFieldData.field_layout) ? "10px": ""}}                                        
                                        name={this.state.checkboxFieldData.field_name}
                                        value={JSON.stringify(this.state.checkboxFieldData.field_value)} 
                                        checked = {this.checkSelectedOptions(field)}                  
                                        onChange={(event)=>{
                                            if(!event.target.checked) {
                                                this.removeCheckedValue(field);
                                            } else{
                                                if(this.state.checkboxFieldData.field_value == " ") {
                                                    this.state.checkboxFieldData.field_value = [];
                                                    this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                }
                                    
                                                this.state.checkboxFieldData.field_value.push(field); 
                                                this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                this.state.selectedOptions.push(field); 
                                                this.setState({selectedOptions: this.state.selectedOptions}); 
                                            }}}
                                    />
                                    <label>{field}</label>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
            :
            (this.state.checkboxFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldData.field_label}</th>                
                    {(this.state.checkboxFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldData.field_instructions}</p> : ""}
                    <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldData.field_name}  value={(this.state.checkboxFieldData.field_value.length > 0) ? JSON.stringify(this.state.checkboxFieldData.field_value) : " "} ></input>
                    <td>
                        <div className={`${(this.state.checkboxFieldData.field_layout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                            {this.state.checkboxFieldData.field_params.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='checkbox'
                                                id='checkbox'
                                                style= {{marginLeft: (this.state.checkboxFieldData.field_layout) ? "10px": ""}}                                        
                                                name={this.state.checkboxFieldData.field_name}
                                                value={JSON.stringify(this.state.checkboxFieldData.field_value)} 
                                                checked = {this.checkSelectedOptions(field)}                  
                                                onChange={(event)=>{
                                                    if(!event.target.checked) {
                                                        this.removeCheckedValue(field);
                                                    } else{
                                                        if(this.state.checkboxFieldData.field_value == " ") {
                                                            this.state.checkboxFieldData.field_value = [];
                                                            this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                        }

                                                        this.state.checkboxFieldData.field_value.push(field); 
                                                        this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                        this.state.selectedOptions.push(field); 
                                                        this.setState({selectedOptions: this.state.selectedOptions}); 
                                                    }}}
                                            />
                                            <label>{field}</label>
                                        </div>
                                    );
                                })
                            }
                        </div>
                    </td>
                </tr>
            </table>
            :
            (this.state.checkboxFieldData.field_pagetype === "taxonomy") ?
            <div className="checkbox mb-3" id="checkbox">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldData.field_label}</label>              
                {(this.state.checkboxFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldData.field_name}  value={(this.state.checkboxFieldData.field_value.length > 0) ? JSON.stringify(this.state.checkboxFieldData.field_value) : " "} ></input>

                <div className={`${(this.state.checkboxFieldData.field_layout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                    {this.state.checkboxFieldData.field_params.map(
                        (field, index) => {
                            
                            return (
                                <div>
                                    <input
                                        type='checkbox'
                                        id='checkbox'
                                        style= {{marginLeft: (this.state.checkboxFieldData.field_layout) ? "10px": ""}}                                        
                                        name={this.state.checkboxFieldData.field_name}
                                        value={JSON.stringify(this.state.checkboxFieldData.field_value)} 
                                        checked = {this.checkSelectedOptions(field)}                  
                                        onChange={(event)=>{
                                            if(!event.target.checked) {
                                                this.removeCheckedValue(field);
                                            } else{
                                                if(this.state.checkboxFieldData.field_value == " ") {
                                                    this.state.checkboxFieldData.field_value = [];
                                                    this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                }

                                                this.state.checkboxFieldData.field_value.push(field); 
                                                this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                this.state.selectedOptions.push(field); 
                                                this.setState({selectedOptions: this.state.selectedOptions}); 
                                            }}}
                                    />
                                    <label>{field}</label>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
            :
            (this.state.checkboxFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldData.field_label}</th>                
                    {(this.state.checkboxFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldData.field_instructions}</p> : ""}
                    <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldData.field_name}  value={(this.state.checkboxFieldData.field_value.length > 0) ? JSON.stringify(this.state.checkboxFieldData.field_value) : " "} ></input>
                    <td>
                        <div className={`${(this.state.checkboxFieldData.field_layout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                            {this.state.checkboxFieldData.field_params.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='checkbox'
                                                id='checkbox'
                                                style= {{marginLeft: (this.state.checkboxFieldData.field_layout) ? "10px": ""}}                                        
                                                name={this.state.checkboxFieldData.field_name}
                                                value={JSON.stringify(this.state.checkboxFieldData.field_value)} 
                                                checked = {this.checkSelectedOptions(field)}                  
                                                onChange={(event)=>{
                                                    if(!event.target.checked) {
                                                        this.removeCheckedValue(field);
                                                    } else{
                                                        if(this.state.checkboxFieldData.field_value == " ") {
                                                            this.state.checkboxFieldData.field_value = [];
                                                            this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                        }

                                                        this.state.checkboxFieldData.field_value.push(field);
                                                        this.setState({checkboxFieldData: this.state.checkboxFieldData}); 
                                                        this.state.selectedOptions.push(field); 
                                                        this.setState({selectedOptions: this.state.selectedOptions}); 
                                                    }}}
                                            />
                                            <label>{field}</label>
                                        </div>
                                    );
                                })
                            }
                        </div>
                    </td>
                </tr>
            </table>
            :
            <div>
                
            </div>
        )
    }
}