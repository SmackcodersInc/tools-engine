import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class TextAreaComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            textareaFieldLabel: this.props.textareaFieldLabel,
            textareaFieldName: this.props.textareaFieldName,
            textareaFieldValue: this.props.textareaFieldValue,
            textareaFieldPlaceholder: this.props.textareaFieldPlaceholder,
            textareaFieldInstructions: this.props.textareaFieldInstructions, 
            textareaFieldPageType: this.props.textareaFieldPageType,  
            textareaFieldLimit: this.props.textareaFieldLimit, 
            textareaFieldRows: this.props.textareaFieldRows,                    
        }    
    }

    render() {
        {console.log("Inside Textarea Field", this.state.textareaFieldValue)}
        return(
            (this.state.textareaFieldPageType ==="post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="textarea">
                <label style={{fontWeight: "bold"}} for="textarea">{this.props.textareaFieldLabel}</label><br></br>                
                {(this.state.textareaFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textareaFieldInstructions}</p> : ""}
                <textarea 
                    className="form-control" 
                    //rows="10"
                    rows={(this.state.textareaFieldRows) !== "" ? this.state.textareaFieldRows : "8"} 
                    cols="50"  
                    id="textarea" 
                    name={this.state.textareaFieldName} 
                    value={this.state.textareaFieldValue} 
                    placeholder={this.state.textareaFieldPlaceholder}
                    maxLength={this.state.textareaFieldLimit}
                    onChange={(event)=>{this.setState({textareaFieldValue: event.target.value}); }} 
                />                
            </div>
            :
            (this.state.textareaFieldPageType ==="user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="textarea">{this.props.textareaFieldLabel}</th><br></br>                
                    {(this.state.textareaFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textareaFieldInstructions}</p> : ""}
                    <td>
                        <textarea 
                            //rows="5" 
                            rows={(this.state.textareaFieldRows) !== "" ? this.state.textareaFieldRows : "5"} 
                            cols="30"  
                            id="textarea" 
                            name={this.state.textareaFieldName} 
                            value={this.state.textareaFieldValue} 
                            placeholder={this.state.textareaFieldPlaceholder}
                            maxLength={this.state.textareaFieldLimit}
                            onChange={(event)=>{this.setState({textareaFieldValue: event.target.value}); }} 
                        />
                    </td>
                </tr>            
            </table>   
            :
            (this.state.textareaFieldPageType ==="taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="textarea">
                <label style={{fontWeight: "bold"}} for="textarea">{this.props.textareaFieldLabel}</label>               
                {(this.state.textareaFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textareaFieldInstructions}</p> : ""}
                <textarea 
                    //rows="3" 
                    rows={(this.state.textareaFieldRows) !== "" ? this.state.textareaFieldRows : "3"} 
                    cols="35"  
                    id="textarea" 
                    name={this.state.textareaFieldName} 
                    value={this.state.textareaFieldValue} 
                    placeholder={this.state.textareaFieldPlaceholder}
                    maxLength={this.state.textareaFieldLimit}
                    onChange={(event)=>{this.setState({textareaFieldValue: event.target.value}); }} 
                />                
            </div> 
            :
            (this.state.textareaFieldPageType ==="taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="textarea">{this.props.textareaFieldLabel}</th><br></br>                
                    {(this.state.textareaFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textareaFieldInstructions}</p> : ""}
                    <td>
                        <textarea 
                            //rows="5"
                            rows={(this.state.textareaFieldRows) !== "" ? this.state.textareaFieldRows : "5"}  
                            cols="65"  
                            id="textarea" 
                            name={this.state.textareaFieldName} 
                            value={this.state.textareaFieldValue} 
                            placeholder={this.state.textareaFieldPlaceholder}
                            maxLength={this.state.textareaFieldLimit}
                            onChange={(event)=>{this.setState({textareaFieldValue: event.target.value}); }} 
                        />
                    </td>
                </tr>            
            </table> 
            :
            <div>

            </div>            
        )
    }
}