import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class EmailComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            emailFieldLabel: this.props.emailFieldLabel,
            emailFieldName: this.props.emailFieldName,
            emailFieldValue: this.props.emailFieldValue,
            emailFieldPlaceholder: this.props.emailFieldPlaceholder,
            emailFieldInstructions: this.props.emailFieldInstructions,             
            emailFieldPrepend: (this.props.emailFieldPrepend == null || this.props.emailFieldPrepend == '<empty string>') ? "" : this.props.emailFieldPrepend, 
            emailFieldAppend: (this.props.emailFieldAppend == null || this.props.emailFieldAppend == '<empty string>') ? "" : this.props.emailFieldAppend, 
            emailFieldPageType: this.props.emailFieldPageType,             
        }    
    }

    calculatePrependWidth(){ 
        return (this.state.emailFieldPrepend.length + 1) * 12;
    }

    calculateAppendWidth(){
        return (this.state.emailFieldAppend.length + 1) * 14;
    }

    getClassName(){
        if(this.state.emailFieldPrepend !== "" || this.state.emailFieldAppend !== ""){
            return "d-flex";
        }
        else{
            return "";
        }
    }

    render() {
        {console.log("Inside Email Field")}
        return(
            (this.state.emailFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="email">
                <label style={{fontWeight: "bold"}} for="email">{this.state.emailFieldLabel}</label><br></br>                
                {(this.state.emailFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.emailFieldInstructions}</p> : ""}
                
                <div className={this.getClassName()}>
                    
                    {(this.state.emailFieldPrepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.emailFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }

                    <input 
                        className="form-control" 
                        type="email" 
                        id="email" 
                        name={this.state.emailFieldName} 
                        value={this.state.emailFieldValue} 
                        placeholder={this.state.emailFieldPlaceholder} 
                        onChange={(event)=>{this.setState({emailFieldValue: event.target.value}); }} 
                    />    

                    {(this.state.emailFieldAppend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.emailFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>                
            </div>
            :
            (this.state.emailFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="email">{this.state.emailFieldLabel}</th>                
                    {(this.state.emailFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.emailFieldInstructions}</p> : ""}
                    <td className={this.getClassName()}>
                        
                        {(this.state.emailFieldPrepend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.emailFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input 
                            size={(this.state.emailFieldPrepend !== "" && this.state.emailFieldAppend !== "") ? "27":(this.state.emailFieldPrepend !== "" || this.state.emailFieldAppend !== "")?"34": "40"}
                            type="email" 
                            id="email" 
                            name={this.state.emailFieldName} 
                            value={this.state.emailFieldValue} 
                            placeholder={this.state.emailFieldPlaceholder} 
                            onChange={(event)=>{this.setState({emailFieldValue: event.target.value}); }} 
                        /> 
                        {(this.state.emailFieldAppend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.emailFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }          
                    </td>
                </tr>
            </table>
            :
            (this.state.emailFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="email">
                <label style={{fontWeight: "bold"}} for="email">{this.state.emailFieldLabel}</label>               
                {(this.state.emailFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.emailFieldInstructions}</p> : ""}
                <div className={this.getClassName()}>
                    
                    {(this.state.emailFieldPrepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.emailFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                    <input 
                        size={(this.state.emailFieldPrepend !== "" && this.state.emailFieldAppend !== "") ? "23":(this.state.emailFieldPrepend !== "" || this.state.emailFieldAppend !== "")?"29": "35"}
                        type="email" 
                        id="email" 
                        name={this.state.emailFieldName} 
                        value={this.state.emailFieldValue} 
                        placeholder={this.state.emailFieldPlaceholder} 
                        onChange={(event)=>{this.setState({emailFieldValue: event.target.value}); }} 
                    /> 
                     {(this.state.emailFieldAppend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.emailFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>                
            </div>
            :
            (this.state.emailFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="email">{this.state.emailFieldLabel}</th>                
                    {(this.state.emailFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.emailFieldInstructions}</p> : ""}
                        <td className={this.getClassName()}>
                        
                            {(this.state.emailFieldPrepend) !== "" ?
                                <div>
                                    <input className="form-control" type="text" placeholder={this.state.emailFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                                </div>
                            : ""
                            }
                            <input 
                                size={(this.state.emailFieldPrepend !== "" && this.state.emailFieldAppend !== "") ? "52":(this.state.emailFieldPrepend !== "" || this.state.emailFieldAppend !== "")?"59": "65"}
                                type="email" 
                                id="email" 
                                name={this.state.emailFieldName} 
                                value={this.state.emailFieldValue} 
                                placeholder={this.state.emailFieldPlaceholder} 
                                onChange={(event)=>{this.setState({emailFieldValue: event.target.value}); }} 
                            /> 
                            {(this.state.emailFieldAppend) !== "" ?
                                <div>
                                    <input className="form-control" type="text" placeholder={this.state.emailFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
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