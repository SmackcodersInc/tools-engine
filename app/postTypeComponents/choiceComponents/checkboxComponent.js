import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class CheckboxComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            checkboxFieldLabel: this.props.checkboxFieldLabel,
            checkboxFieldName: this.props.checkboxFieldName,
            checkboxFieldValue: JSON.parse(this.props.checkboxFieldValue),
            checkboxFieldOptions: JSON.parse(this.props.checkboxFieldOptions),
            checkboxFieldInstructions: this.props.checkboxFieldInstructions,
            checkboxFieldLayout: this.props.checkboxFieldLayout, 
            selectedOptions: [],
            checkboxFieldPageType: this.props.checkboxFieldPageType,                       
        }   
    }

    checkSelectedOptions(field) {
        console.log("Checkbox valuess", this.state.checkboxFieldValue);
        for(var i=0; i<this.state.checkboxFieldValue.length; i++) {
            if(field === this.state.checkboxFieldValue[i]) {
                return true;
            }
        }
        return false;
    }

    removeCheckedValue(field) {
        for(var i=0; i<this.state.checkboxFieldValue.length; i++) {
            if(field === this.state.checkboxFieldValue[i]) {
                this.state.checkboxFieldValue.splice(i,1);
            }
        }
        this.setState({checkboxFieldValue: this.state.checkboxFieldValue});
        this.checkSelectedOptions(field);
    }

    render() {
        {console.log("Inside checkbox Field")}
        {console.log("select array", this.state.selectedOptions)}
        return(
            (this.state.checkboxFieldPageType === "post") ?
            <div className="checkbox mb-3" id="checkbox">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldLabel}</label><br></br>                
                {(this.state.checkboxFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldInstructions}</p> : ""}
                <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldName}  value={(this.state.checkboxFieldValue.length > 0) ? JSON.stringify(this.state.checkboxFieldValue) : " "} ></input>

                <div className={`${(this.state.checkboxFieldLayout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                    {this.state.checkboxFieldOptions.map(
                        (field, index) => {
                            
                            return (
                                <div>
                                    <input
                                        type='checkbox'
                                        id='checkbox'
                                        style= {{marginLeft: (this.state.checkboxFieldLayout) ? "10px": ""}}                                        
                                        name={this.state.checkboxFieldName}
                                        value={JSON.stringify(this.state.checkboxFieldValue)} 
                                        checked = {this.checkSelectedOptions(field)}                  
                                        onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.checkboxFieldValue.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
                                    />
                                    <label>{field}</label>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
            :
            (this.state.checkboxFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldLabel}</th>                
                    {(this.state.checkboxFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldInstructions}</p> : ""}
                    <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldName}  value={(this.state.checkboxFieldValue.length > 0) ? JSON.stringify(this.state.checkboxFieldValue) : " "} ></input>
                    <td>
                        <div className={`${(this.state.checkboxFieldLayout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                            {this.state.checkboxFieldOptions.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='checkbox'
                                                id='checkbox'
                                                style= {{marginLeft: (this.state.checkboxFieldLayout) ? "10px": ""}}                                        
                                                name={this.state.checkboxFieldName}
                                                value={JSON.stringify(this.state.checkboxFieldValue)} 
                                                checked = {this.checkSelectedOptions(field)}                  
                                                onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.checkboxFieldValue.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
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
            (this.state.checkboxFieldPageType === "taxonomy") ?
            <div className="checkbox mb-3" id="checkbox">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldLabel}</label>              
                {(this.state.checkboxFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldInstructions}</p> : ""}
                <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldName}  value={(this.state.checkboxFieldValue.length > 0) ? JSON.stringify(this.state.checkboxFieldValue) : " "} ></input>

                <div className={`${(this.state.checkboxFieldLayout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                    {this.state.checkboxFieldOptions.map(
                        (field, index) => {
                            
                            return (
                                <div>
                                    <input
                                        type='checkbox'
                                        id='checkbox'
                                        style= {{marginLeft: (this.state.checkboxFieldLayout) ? "10px": ""}}                                        
                                        name={this.state.checkboxFieldName}
                                        value={JSON.stringify(this.state.checkboxFieldValue)} 
                                        checked = {this.checkSelectedOptions(field)}                  
                                        onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.checkboxFieldValue.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
                                    />
                                    <label>{field}</label>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
            :
            (this.state.checkboxFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldLabel}</th>                
                    {(this.state.checkboxFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldInstructions}</p> : ""}
                    <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldName}  value={(this.state.checkboxFieldValue.length > 0) ? JSON.stringify(this.state.checkboxFieldValue) : " "} ></input>
                    <td>
                        <div className={`${(this.state.checkboxFieldLayout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                            {this.state.checkboxFieldOptions.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='checkbox'
                                                id='checkbox'
                                                style= {{marginLeft: (this.state.checkboxFieldLayout) ? "10px": ""}}                                        
                                                name={this.state.checkboxFieldName}
                                                value={JSON.stringify(this.state.checkboxFieldValue)} 
                                                checked = {this.checkSelectedOptions(field)}                  
                                                onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.checkboxFieldValue.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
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