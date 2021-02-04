import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class TaxonomyComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            taxonomyFieldLabel: this.props.taxonomyFieldLabel,
            taxonomyFieldName: this.props.taxonomyFieldName,
            taxonomyFieldValue: JSON.parse(this.props.taxonomyFieldValue),
            taxonomyFieldOptions: JSON.parse(this.props.taxonomyFieldOptions),
            taxonomyFieldInstructions: this.props.taxonomyFieldInstructions, 
            selectedOptions: [],
            taxonomyFieldPageType: this.props.taxonomyFieldPageType,      
        }   
    }

    checkSelectedOptions(field) {
        console.log("Checkbox valuess", this.state.taxonomyFieldValue);
        for(var i=0; i<this.state.taxonomyFieldValue.length; i++) {
            if(field.id === this.state.taxonomyFieldValue[i].id) {
                return true;
            }
        }
        return false;
    }

    removeCheckedValue(field) {
        for(var i=0; i<this.state.taxonomyFieldValue.length; i++) {
            if(field.id === this.state.taxonomyFieldValue[i].id) {
                this.state.taxonomyFieldValue.splice(i,1);
            }
        }
        this.setState({taxonomyFieldValue: this.state.taxonomyFieldValue});
        this.checkSelectedOptions(field);
    }

    render() {
        {console.log("Inside checkbox Field")}
        {console.log("select array length", this.state.taxonomyFieldValue.length)}
        return(
            (this.state.taxonomyFieldPageType === "post") ?
            <div className="mb-3" id="taxonomy">
                <label style={{fontWeight: "bold"}} for="taxonomy">{this.state.taxonomyFieldLabel}</label><br></br>                
                {(this.state.taxonomyFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.taxonomyFieldInstructions}</p> : ""}
                <input type="hidden" id="taxonomy-hidden" name={this.state.taxonomyFieldName}  value={(this.state.taxonomyFieldValue.length > 0) ? JSON.stringify(this.state.taxonomyFieldValue) : " "} ></input>
                <div className="border">
                    {this.state.taxonomyFieldOptions.map(
                        (field, index) => {
                            
                            return (
                                <div className="form-control border-0">
                                    <input
                                        type='checkbox'
                                        id='taxonomy'
                                        name={this.state.taxonomyFieldName}
                                        value={JSON.stringify(this.state.taxonomyFieldValue)} 
                                        checked = {this.checkSelectedOptions(field)}                  
                                        onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.taxonomyFieldValue.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
                                    />
                                    <label>{field.label}</label>
                                </div>
                            );
                        })
                    }
                </div>
            </div>
            :
            (this.state.taxonomyFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="taxonomy">{this.state.taxonomyFieldLabel}</th>                
                    {(this.state.taxonomyFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.taxonomyFieldInstructions}</p> : ""}
                    <td>
                        <input type="hidden" id="taxonomy-hidden" name={this.state.taxonomyFieldName}  value={(this.state.taxonomyFieldValue.length > 0) ? JSON.stringify(this.state.taxonomyFieldValue) : " "} ></input>
                            {this.state.taxonomyFieldOptions.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='checkbox'
                                                id='taxonomy'
                                                name={this.state.taxonomyFieldName}
                                                value={JSON.stringify(this.state.taxonomyFieldValue)} 
                                                checked = {this.checkSelectedOptions(field)}                  
                                                onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.taxonomyFieldValue.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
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
            (this.state.taxonomyFieldPageType === "taxonomy") ?
            <div className="checkbox mb-3" id="taxonomy">
                <label style={{fontWeight: "bold"}} for="taxonomy">{this.state.taxonomyFieldLabel}</label>               
                {(this.state.taxonomyFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.taxonomyFieldInstructions}</p> : ""}
                <div>
                <input type="hidden" id="taxonomy-hidden" name={this.state.taxonomyFieldName}  value={(this.state.taxonomyFieldValue.length > 0) ? JSON.stringify(this.state.taxonomyFieldValue) : " "} ></input>
                
                    {this.state.taxonomyFieldOptions.map(
                        (field, index) => {
                            
                            return (
                                <>
                                    <input
                                        type='checkbox'
                                        id='taxonomy'
                                        name={this.state.taxonomyFieldName}
                                        value={JSON.stringify(this.state.taxonomyFieldValue)} 
                                        checked = {this.checkSelectedOptions(field)}                  
                                        onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.taxonomyFieldValue.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
                                    />
                                    <span>{field.label}</span><br></br>
                                </>
                            );
                        })
                    }
                </div>
            </div>
            :
            (this.state.taxonomyFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="taxonomy">{this.state.taxonomyFieldLabel}</th>                
                    {(this.state.taxonomyFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.taxonomyFieldInstructions}</p> : ""}
                    <td> 
                        <input type="hidden" id="taxonomy-hidden" name={this.state.taxonomyFieldName}  value={(this.state.taxonomyFieldValue.length > 0) ? JSON.stringify(this.state.taxonomyFieldValue) : " "} ></input>
                            {this.state.taxonomyFieldOptions.map(
                                (field, index) => {
                                    
                                    return (
                                        <div>
                                            <input
                                                type='checkbox'
                                                id='taxonomy'
                                                name={this.state.taxonomyFieldName}
                                                value={JSON.stringify(this.state.taxonomyFieldValue)} 
                                                checked = {this.checkSelectedOptions(field)}                  
                                                onChange={(event)=>{if(!event.target.checked) {this.removeCheckedValue(field);} else{this.state.taxonomyFieldValue.push(field); this.state.selectedOptions.push(field); this.setState({selectedOptions: this.state.selectedOptions}); }}}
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