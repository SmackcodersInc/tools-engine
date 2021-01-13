import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class NumberComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            numberFieldLabel: this.props.numberFieldLabel,
            numberFieldName: this.props.numberFieldName,
            numberFieldValue: this.props.numberFieldValue,
            numberFieldPlaceholder: this.props.numberFieldPlaceholder,
            numberFieldInstructions: this.props.numberFieldInstructions,              
            numberFieldPrepend: (this.props.numberFieldPrepend == null || this.props.numberFieldPrepend == '<empty string>') ? "" : this.props.numberFieldPrepend, 
            numberFieldAppend: (this.props.numberFieldAppend == null || this.props.numberFieldAppend == '<empty string>') ? "" : this.props.numberFieldAppend, 
            numberFieldPageType: this.props.numberFieldPageType,              
        }    
    }

    calculatePrependWidth(){ 
        return (this.state.numberFieldPrepend.length + 1) * 12;
    }

    calculateAppendWidth(){
        return (this.state.numberFieldAppend.length + 1) * 14;
    }

    getClassName(){
        if(this.state.numberFieldPrepend !== "" || this.state.numberFieldAppend !== ""){
            return "d-flex";
        }
        else{
            return "";
        }
    }

    render() {
        {console.log("Inside Number Field")}
        return(
            (this.state.numberFieldPageType === "post") ?
            
            <div className="wp-ultimate-custom-fields mb-3" id="number">
                <label style={{fontWeight: "bold"}} for="number">{this.state.numberFieldLabel}</label><br></br>                
                {(this.state.numberFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldInstructions}</p> : ""} 
                <div className={this.getClassName()}>
                    
                    {(this.state.numberFieldPrepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.numberFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                    <input 
                        className="form-control" 
                        type="number" 
                        id="number" 
                        name={this.state.numberFieldName} 
                        value={this.state.numberFieldValue} 
                        placeholder={this.state.numberFieldPlaceholder} 
                        onChange={(event)=>{this.setState({numberFieldValue: event.target.value}); }} 
                    /> 
                    
                    {(this.state.numberFieldAppend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.numberFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>            
            </div>
            :
            (this.state.numberFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="number">{this.state.numberFieldLabel}</th>                
                    {(this.state.numberFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldInstructions}</p> : ""} 
                    <td className={this.getClassName()}>
                    
                        {(this.state.numberFieldPrepend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.numberFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input
                            size={(this.state.numberFieldPrepend !== "" && this.state.numberFieldAppend !== "") ? "27":(this.state.numberFieldPrepend !== "" || this.state.numberFieldAppend !== "")?"34": "40"} 
                            type="number" 
                            id="number" 
                            name={this.state.numberFieldName} 
                            value={this.state.numberFieldValue} 
                            placeholder={this.state.numberFieldPlaceholder} 
                            onChange={(event)=>{this.setState({numberFieldValue: event.target.value}); }} 
                        /> 
                        {(this.state.numberFieldAppend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.numberFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }    
                    </td>
                </tr>
            </table>
            :
            (this.state.numberFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="number">
                <label style={{fontWeight: "bold"}} for="number">{this.state.numberFieldLabel}</label>               
                {(this.state.numberFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldInstructions}</p> : ""}             
                <div className={this.getClassName()}>
                    
                    {(this.state.numberFieldPrepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.numberFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }   
                    <input 
                        size={(this.state.numberFieldPrepend !== "" && this.state.numberFieldAppend !== "") ? "23":(this.state.numberFieldPrepend !== "" || this.state.numberFieldAppend !== "")?"29": "35"} 
                        type="number" 
                        id="number" 
                        name={this.state.numberFieldName} 
                        value={this.state.numberFieldValue} 
                        placeholder={this.state.numberFieldPlaceholder} 
                        onChange={(event)=>{this.setState({numberFieldValue: event.target.value}); }} 
                    />  
                    
                    {(this.state.numberFieldAppend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.numberFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>              
            </div>
            :
            (this.state.numberFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="number">{this.state.numberFieldLabel}</th><br></br>                
                    {(this.state.numberFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldInstructions}</p> : ""} 
                    <td className={this.getClassName()}>
                    
                        {(this.state.numberFieldPrepend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.numberFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input
                            size={(this.state.numberFieldPrepend !== "" && this.state.numberFieldAppend !== "") ? "52":(this.state.numberFieldPrepend !== "" || this.state.numberFieldAppend !== "")?"59": "65"} 
                            type="number" 
                            id="number" 
                            name={this.state.numberFieldName} 
                            value={this.state.numberFieldValue} 
                            placeholder={this.state.numberFieldPlaceholder} 
                            onChange={(event)=>{this.setState({numberFieldValue: event.target.value}); }} 
                        />  
                        {(this.state.numberFieldAppend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.numberFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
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