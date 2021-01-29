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
        console.log('minus click');
        this.state.showRowArray.splice(rowIndex, 1);
        this.setState(showRowArray, this.state.showRowArray);
    }

    repeaterFunction(repeaterFields, repeaterIndex){
        return(
            (repeaterFields.id.includes("tools-engine-innerrepeater-text-")) ? this.textFunction(repeaterFields, repeaterIndex) :
            (repeaterFields.id.includes("tools-engine-innerrepeater-number-")) ? this.numberFunction(repeaterFields, repeaterIndex) :
            ""
        )
    }

    textFunction(groupFields, repeaterIndex){
        {console.log("repeaterIndex", groupFields)}
        return(
            <TextComponent
                textFieldName={groupFields.field_name + "__" + repeaterIndex}
                textFieldLabel={groupFields.field_label}
                textFieldValue={groupFields.field_value[repeaterIndex]}
                textFieldPlaceholder={groupFields.field_placeholder}
                textFieldInstructions={groupFields.field_instructions}
                textFieldPrepend={groupFields.field_prepend}
                textFieldAppend={groupFields.field_append}
                textFieldPageType={groupFields.field_page_type}
                textFieldLimit={groupFields.field_limit}
            />
        )
    }

    numberFunction(groupFields, repeaterIndex){
        return(
            <NumberComponent
                numberFieldName={groupFields.field_name + "__" + repeaterIndex}
                numberFieldLabel={groupFields.field_label}
                numberFieldValue={groupFields.field_value[repeaterIndex]}
                numberFieldPlaceholder={groupFields.field_placeholder}
                numberFieldInstructions={groupFields.field_instructions}
                numberFieldPrepend={groupFields.field_prepend}
                numberFieldAppend={groupFields.field_append}
                numberFieldPageType={groupFields.field_page_type}
            />
        )
    }

    render() {
        {console.log("Inside repeater Field", this.state.repeatRowArray)}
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
                                            <tr>
                                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                                    return(
                                                        (rowindex == 0) ? 
                                                        <th className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></th> 
                                                        :
                                                        (this.state.repeatFieldsLength == rowindex + 1) ?
                                                            <th className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><i className="fa fa-minus-circle" aria-hidden="true" onClick={(event) => {this.minusFunction(rowIndex)}}></i></th> 
                                                        :
                                                        <td className="border" style={{paddingTop:"7px", paddingBottom: "7px"}} for="text">{this.repeaterFunction(rowLabel, rowIndex)}</td>  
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