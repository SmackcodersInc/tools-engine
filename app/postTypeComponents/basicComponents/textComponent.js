import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class TextComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            textFieldLabel: this.props.textFieldLabel,
            textFieldName: this.props.textFieldName,
            textFieldValue: this.props.textFieldValue, 
            textFieldPlaceholder: this.props.textFieldPlaceholder,
            textFieldInstructions: this.props.textFieldInstructions,             
            //textFieldRequired: this.props.textFieldRequired,
            //textFieldRequiredAlert: this.props.textFieldRequiredAlert,  
            textFieldPrepend: (this.props.textFieldPrepend == null || this.props.textFieldPrepend == '<empty string>') ? "" : this.props.textFieldPrepend,
            textFieldAppend: (this.props.textFieldAppend == null || this.props.textFieldAppend == '<empty string>') ? "" : this.props.textFieldAppend, 
            textFieldPageType: this.props.textFieldPageType,    
            textFieldLimit: this.props.textFieldLimit,              
        }    
    }

    calculatePrependWidth(){ 
        return (this.state.textFieldPrepend.length + 1) * 12;
    }

    calculateAppendWidth(){
        return (this.state.textFieldAppend.length + 1) * 14;
    }

    getClassName(){
        if(this.state.textFieldPrepend !== "" || this.state.textFieldAppend !== ""){
            return "d-flex";
        }
        else{
            return "";
        }
    }

    render() {
        {console.log("Inside Text Field")}
        return(
            (this.state.textFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.textFieldLabel}{(this.state.textFieldRequired) === 'true' ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>                
                {/* {(this.state.textFieldRequiredAlert) === "true" ? <div style={{color: "red"}}>This field is required</div> : ""} */}
                {(this.state.textFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldInstructions}</p> : ""}
                
                <div className={this.getClassName()}>
                    
                    { (this.state.textFieldPrepend !== "")   ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.textFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }

                    <input 
                        className="form-control" 
                        type="text" 
                        id="text" 
                        name={this.state.textFieldName} 
                        value={this.state.textFieldValue} 
                        placeholder={this.state.textFieldPlaceholder} 
                        maxLength={this.state.textFieldLimit}
                        onChange={(event)=>{this.setState({textFieldValue: event.target.value}); }} 
                    />  

                    {(this.state.textFieldAppend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.textFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>                
            </div>
            :
            (this.state.textFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.textFieldLabel}</label>               
                {(this.state.textFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldInstructions}</p> : ""}
                <div className={this.getClassName()}>
                    
                    { (this.state.textFieldPrepend !== "")   ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.textFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                    <input 
                        size={(this.state.textFieldPrepend !== "" && this.state.textFieldAppend !== "") ? "23":(this.state.textFieldPrepend !== "" || this.state.textFieldAppend !== "")?"29": "35"}
                        className="mb-2"
                        type="text" 
                        id="text" 
                        name={this.state.textFieldName} 
                        value={this.state.textFieldValue} 
                        placeholder={this.state.textFieldPlaceholder} 
                        maxLength={this.state.textFieldLimit}
                        onChange={(event)=>{this.setState({textFieldValue: event.target.value}); }} 
                    />  
                    {(this.state.textFieldAppend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.textFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>               
            </div>
            :
            (this.state.textFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="text">{this.props.textFieldLabel}</th>                
                    {(this.state.textFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldInstructions}</p> : ""}
                    <td className={this.getClassName()}>
                        { (this.state.textFieldPrepend !== "")   ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.textFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input 
                            size={(this.state.textFieldPrepend !== "" && this.state.textFieldAppend !== "") ? "27":(this.state.textFieldPrepend !== "" || this.state.textFieldAppend !== "")?"34": "40"}
                            type="text" 
                            id="text" 
                            name={this.state.textFieldName} 
                            value={this.state.textFieldValue} 
                            placeholder={this.state.textFieldPlaceholder} 
                            maxLength={this.state.textFieldLimit}
                            onChange={(event)=>{this.setState({textFieldValue: event.target.value}); }} 
                        />   
                        {(this.state.textFieldAppend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.textFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                    </td>
                </tr>
            </table>
            :
            (this.state.textFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="text">{this.props.textFieldLabel}</th> 
                {(this.state.textFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldInstructions}</p> : ""}
                    <td className={this.getClassName()}>
                        
                        
                        { (this.state.textFieldPrepend !== "")   ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.textFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        } 
                        <input 
                            size={(this.state.textFieldPrepend !== "" && this.state.textFieldAppend !== "") ? "52":(this.state.textFieldPrepend !== "" || this.state.textFieldAppend !== "")?"59": "65"}
                            type="text" 
                            id="text" 
                            name={this.state.textFieldName} 
                            value={this.state.textFieldValue} 
                            placeholder={this.state.textFieldPlaceholder} 
                            maxLength={this.state.textFieldLimit}
                            onChange={(event)=>{this.setState({textFieldValue: event.target.value}); }} 
                        /> 
                        {(this.state.textFieldAppend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.textFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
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