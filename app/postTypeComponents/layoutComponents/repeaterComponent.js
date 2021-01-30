import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import TextComponent from '../basicComponents/textComponent.js';
import NumberComponent from '../basicComponents/numberComponent.js';

export default class RepeaterComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            repeatFieldLabel: this.props.repeatFieldLabel,
            repeatFieldName: this.props.repeatFieldName,
            repeatFieldInstructions: this.props.repeatFieldInstructions,              
            repeatFieldPageType: this.props.repeatFieldPageType,  
            repeatFieldFields: JSON.parse(this.props.repeatFieldFields),
            repeatFieldsLength: JSON.parse(this.props.repeatFieldFields).length,
            showRowArray: (this.props.repeatRowArray == null || this.props.repeatRowArray == undefined ) ? [] : JSON.parse(this.props.repeatRowArray),
        }    
    }

    minusFunction(rowIndex){
        this.state.showRowArray.splice(rowIndex, 1);
        //this.setState({ showRowArray: this.state.showRowArray}); 

        this.state.repeatFieldFields.map((fieldLabel, fieldIndex) => {
                (fieldIndex == 0 || this.state.repeatFieldsLength == fieldIndex + 1) ?    
                ""
                : 
                this.state.repeatFieldFields[fieldIndex].field_value.splice(rowIndex, 1)
            
        })  
        this.setState({ repeatFieldFields: this.state.repeatFieldFields}); 
    }

    repeaterFunction(repeaterIndex, repeaterArrayIndex){
        return(
            (this.state.repeatFieldFields[repeaterIndex].id.includes("tools-engine-innerrepeater-text-")) ? this.textFunction(repeaterIndex, repeaterArrayIndex) :
            (this.state.repeatFieldFields[repeaterIndex].id.includes("tools-engine-innerrepeater-number-")) ? this.numberFunction(repeaterIndex, repeaterArrayIndex) :
            ""
        )
    }

    textFunction(repeaterIndex, repeaterArrayIndex){
        return(
            <TextComponent
                key={repeaterIndex}
                textFieldName={this.state.repeatFieldFields[repeaterIndex].field_name + "__" + repeaterArrayIndex}
                textFieldLabel={this.state.repeatFieldFields[repeaterIndex].field_label}
                textFieldValue={this.state.repeatFieldFields[repeaterIndex].field_value[repeaterArrayIndex]}
                textFieldPlaceholder={this.state.repeatFieldFields[repeaterIndex].field_placeholder}
                textFieldInstructions={this.state.repeatFieldFields[repeaterIndex].field_instructions}
                textFieldPrepend={this.state.repeatFieldFields[repeaterIndex].field_prepend}
                textFieldAppend={this.state.repeatFieldFields[repeaterIndex].field_append}
                textFieldPageType={this.state.repeatFieldFields[repeaterIndex].field_page_type}
                textFieldLimit={this.state.repeatFieldFields[repeaterIndex].field_limit}
            />
        )
    }

    numberFunction(repeaterIndex, repeaterArrayIndex){
        return(
            <NumberComponent
                key={repeaterIndex}
                numberFieldName={this.state.repeatFieldFields[repeaterIndex].field_name + "__" + repeaterArrayIndex}
                numberFieldLabel={this.state.repeatFieldFields[repeaterIndex].field_label}
                numberFieldValue={this.state.repeatFieldFields[repeaterIndex].field_value[repeaterArrayIndex]}
                numberFieldPlaceholder={this.state.repeatFieldFields[repeaterIndex].field_placeholder}
                numberFieldInstructions={this.state.repeatFieldFields[repeaterIndex].field_instructions}
                numberFieldPrepend={this.state.repeatFieldFields[repeaterIndex].field_prepend}
                numberFieldAppend={this.state.repeatFieldFields[repeaterIndex].field_append}
                numberFieldPageType={this.state.repeatFieldFields[repeaterIndex].field_page_type}
            />
        )
    }

    render() {
        {console.log("Inside repeater Field")}
        return(
            (this.state.repeatFieldPageType === "post") ?
            <div className="tools-engine mb-3" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}</label><br></br>                
                {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}
                <input type="hidden" id="repeater-hidden" name={this.state.repeatFieldName}  value={this.state.showRowArray.length}></input>
                <div>
                    <table className="form-table">
                        <thead>
                            <tr>
                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                    return(
                                        (rowindex == 0 || this.state.repeatFieldsLength == rowindex + 1 ) ? 
                                            <th className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px"}}></th> 
                                        :
                                        <th className="border text-center" style={{fontWeight: "bold", paddingTop:"7px", paddingBottom: "7px"}} for="text">{rowLabel.field_label}</th> 
                                    )
                                })}
                            </tr>
                        </thead>

                        <tbody> 
                            {( this.state.showRowArray.length > 0) ?  
                                    this.state.showRowArray.map((rowArray, rowIndex) => {
                                        return(
                                            <tr key={rowIndex}>
                                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                                    return(
                                                        (rowindex == 0) ? 
                                                        <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td> 
                                                        :
                                                        (this.state.repeatFieldsLength == rowindex + 1) ?
                                                            <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><i className="fa fa-minus-circle" aria-hidden="true" onClick={(event) => {this.minusFunction(rowIndex)}}></i></td> 
                                                        :
                                                        <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px"}} for="text">{this.repeaterFunction(rowindex, rowIndex)}</td>  
                                                    )
                                                }) } 
                                            </tr>
                                        )
                                    })   
                            : "" }
                        </tbody>     
                    </table>
                </div>
                    
                <div className="float-right">    
                    <button 
                        type="button" 
                        style={{backgroundColor: "#00a699",color: "white"}}
                        // className="btn btn-light btn-sm border float-right text-center" 
                        className="btn btn-light btn-sm border" 
                        onClick={(event)=>{ 
                            this.state.showRowArray.push(0);
                            this.setState({ showRowArray: this.state.showRowArray}); 
                        }
                    } 
                    >
                        Add Row
                    </button>    
                </div>
            </div>

            :
            (this.state.repeatFieldPageType === "taxonomy") ?
            <div className="tools-engine mb-3" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}</label>               
                {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}     
            </div>
            :
            (this.state.repeatFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}</th>                
                    {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}
                    <td>
                        
                    </td>
                </tr>
            </table>
            :
            (this.state.repeatFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}</th> 
                {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}
                    <td>
                        
                    </td>
                </tr>
            </table>
            :
            <div>
                
            </div>
        )
    }
}