import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';
import TextComponent from '../basicComponents/textComponent.js';
import NumberComponent from '../basicComponents/numberComponent.js';
import TextAreaComponent from '../basicComponents/textareaComponent.js';
import EmailComponent from '../basicComponents/emailComponent.js';
import RangeComponent from '../basicComponents/rangeComponent.js';
import UrlComponent from '../basicComponents/urlComponent.js';
import PasswordComponent from '../basicComponents/passwordComponent.js';
import ButtonGroupComponent from '../choiceComponents/buttonGroupComponent.js';
import CheckboxComponent from '../choiceComponents/checkboxComponent.js';
import RadioButtonComponent from '../choiceComponents/radioButtonComponent.js';
import SelectComponent from '../choiceComponents/selectComponent.js';
import TrueFalseComponent from '../choiceComponents/trueFalseComponent.js';
import ColorPickerComponent from '../jqueryComponents/colorPickerComponent.js';
import DateTimePickerComponent from '../jqueryComponents/dateTimePickerComponent.js';
import DatePickerComponent from '../jqueryComponents/datePickerComponent.js';
import TimePickerComponent from '../jqueryComponents/timePickerComponent.js';
import LinkComponent from '../relationalComponents/linkComponent.js';
import PostObjectComponent from '../relationalComponents/postObjectComponent.js';
import RelationalComponent from '../relationalComponents/relationalComponent.js';
import TaxonomyComponent from '../relationalComponents/taxonomyComponent.js';
import UserComponent from '../relationalComponents/userComponent.js';
import MessageComponent from '../layoutComponents/messageComponent.js';
import ImageComponent from '../contentComponents/imageComponent.js';
import FileComponent from '../contentComponents/fileComponent.js';
import OembedComponent from '../contentComponents/oembedComponent.js';
import WysiwygComponent from '../contentComponents/wysiwygComponent.js';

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
                
                this.deleteFunction(fieldIndex, rowIndex);
                
            
                //this.state.repeatFieldFields[fieldIndex].data_params.field_value.splice(rowIndex, 1)
            
        })  
        this.setState({ repeatFieldFields: this.state.repeatFieldFields}); 
    }

    deleteFunction(fieldIndex, rowIndex){
        if(this.state.repeatFieldFields[fieldIndex].data_params.length == 1){

        }else{
            this.state.repeatFieldFields[fieldIndex].data_params.splice(rowIndex, 1)
        }
        this.setState({ repeatFieldFields: this.state.repeatFieldFields}); 
    }

    repeaterFunction(repeaterLabel, repeaterindex, repeaterArrayIndex){
        console.log("repeater index", repeaterindex)
        console.log("repeaterarray index", repeaterArrayIndex)
       // this.testAjaxFunction();
       
        //console.log("repeaterindex chand")
        return(
            (repeaterLabel.id.includes("tools-engine-innerrepeater-textfield-")) ? <TextComponent textFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'text')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-textarea-")) ? <TextAreaComponent textareaFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'textarea')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-number-")) ? <NumberComponent numberFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'number')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-range-")) ? <RangeComponent rangeFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'range')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-email-")) ? <EmailComponent emailFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'email')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-url-")) ? <UrlComponent urlFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'url')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-password-")) ? <PasswordComponent passwordFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'password')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-postobject-")) ? <PostObjectComponent postobjectFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'postobject')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-user-")) ? <UserComponent userFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'user')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-taxonomy-")) ? <TaxonomyComponent taxonomyFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'taxonomy')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-link-")) ? this.linkFunction(repeaterLabel.data_params):
            (repeaterLabel.id.includes("tools-engine-innerrepeater-select-")) ? <SelectComponent selectFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'select')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-relationship-")) ?  this.relationalFunction(repeaterLabel.data_params) :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-checkbox-")) ? <CheckboxComponent checkboxFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'checkbox')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-radiobutton-")) ? <RadioButtonComponent radioButtonFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'radiobutton')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-truefalse-")) ? <TrueFalseComponent trueFalseFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'truefalse')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-buttongroup-")) ? <ButtonGroupComponent buttonGroupFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'buttongroup')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-datepicker-")) ? <DatePickerComponent dateFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'date')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-datetimepicker-")) ? <DateTimePickerComponent dateTimeFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'datetime')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-time-")) ? <TimePickerComponent timeFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'time')} /> :
            // (repeaterLabel.id.includes("tools-engine-innerrepeater-colorpicker-")) ? <ColorPickerComponent colorFieldParams={JSON.stringify(repeaterLabel.data_params)} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-colorpicker-")) ? <ColorPickerComponent colorFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'color')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-message-")) ? <MessageComponent messageFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'message')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-image-")) ? <ImageComponent imageFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'image')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-file-")) ? <FileComponent fileFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'file')} /> :
            (repeaterLabel.id.includes("tools-engine-innerrepeater-oEmbed-")) ? <OembedComponent oembedFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex, 'oembed')} /> :

            (repeaterLabel.id.includes("tools-engine-innerrepeater-wysiwyg-")) ? <WysiwygComponent/> :

            ""  
        )
    }

    resultFunction(repeaterData, repeaterIndex, repeaterArrayIndex, type){
        var testarray = [];
        testarray = JSON.parse(this.props.repeatFieldFields)[repeaterIndex].data_params;
      
        if(testarray.length == 1){
            console.log('comes')
            testarray = JSON.parse(this.props.repeatFieldFields)[repeaterIndex].data_params[0];
            testarray.field_name = testarray.field_name + "__" + repeaterArrayIndex;
        }
        else{
            testarray = JSON.parse(this.props.repeatFieldFields)[repeaterIndex].data_params[repeaterArrayIndex];
            testarray.field_name = testarray.field_name + "__" + repeaterArrayIndex;
        }
        return JSON.stringify(testarray);
    }

    linkFunction(repeaterData, repeaterIndex, repeaterArrayIndex){
        return(
            <LinkComponent
                linkFieldName={this.state.repeatFieldFields[repeaterIndex].field_name + "__" + repeaterArrayIndex}
                linkFieldLabel={this.state.repeatFieldFields[repeaterIndex].field_label}
                linkFieldValue={this.state.repeatFieldFields[repeaterIndex].field_value[repeaterArrayIndex]}
                linkFieldInstructions={this.state.repeatFieldFields[repeaterIndex].field_instructions}
                linkFieldOptions={this.state.repeatFieldFields[repeaterIndex].field_options}
                linkFieldPageType={this.state.repeatFieldFields[repeaterIndex].field_page_type}
            />
        )
    }

    relationalFunction(repeaterData, repeaterIndex, repeaterArrayIndex){
        return(
            <RelationalComponent
                relationalFieldName={this.state.repeatFieldFields[repeaterIndex].field_name + "__" + repeaterArrayIndex}
                relationalFieldLabel={this.state.repeatFieldFields[repeaterIndex].field_label}
                relationalFieldValue={this.state.repeatFieldFields[repeaterIndex].field_value[repeaterArrayIndex]}
                relationalFieldOptions={this.state.repeatFieldFields[repeaterIndex].field_options}
                relationalFieldTaxos={this.state.repeatFieldFields[repeaterIndex].field_taxos}
                relationalFieldFilters={this.state.repeatFieldFields[repeaterIndex].field_filters}
                relationalFieldInstructions={this.state.repeatFieldFields[repeaterIndex].field_instructions}
                relationalFieldMaximumPosts={this.state.repeatFieldFields[repeaterIndex].field_maximum_posts}
                relationalFieldPageType={this.state.repeatFieldFields[repeaterIndex].field_page_type}
            />
        )
    }

    render() {
        {console.log("Inside repeater Field", this.state.repeatFieldFields)}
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
                                     {console.log("rpeater rows", rowLabel.data_params)}
                                    return(
                                        (rowindex == 0 || this.state.repeatFieldsLength == rowindex + 1 ) ? 
                                        
                                            <th className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px"}}></th> 
                                        :
                                        <th className="border text-center" style={{fontWeight: "bold", paddingTop:"7px", paddingBottom: "7px"}} for="text">{rowLabel.data_params[0].field_label}</th> 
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
                                                   // console.log('rowindex', rowindex);
                                                    return(
                                                        (rowindex == 0) ? 
                                                        <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td> 
                                                        :
                                                        (this.state.repeatFieldsLength == rowindex + 1) ?
                                                            <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><i className="fa fa-minus-circle" aria-hidden="true" onClick={(event) => {this.minusFunction(rowIndex)}}></i></td> 
                                                        :
                                                        <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px"}} for="text">{this.repeaterFunction(rowLabel, rowindex, rowIndex)}</td>  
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

                <input type="hidden" id="repeater-hidden" name={this.state.repeatFieldName}  value={this.state.showRowArray.length}></input>
                <div>
                    <table className="form-table">
                        <thead>
                            <tr>
                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                     {console.log("rpeater rows", rowLabel.data_params)}
                                    return(
                                        (rowindex == 0 || this.state.repeatFieldsLength == rowindex + 1 ) ? 
                                        
                                            <th className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px"}}></th> 
                                        :
                                        <th className="border text-center" style={{fontWeight: "bold", paddingTop:"7px", paddingBottom: "7px"}} for="text">{rowLabel.data_params[0].field_label}</th> 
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
                                                   // console.log('rowindex', rowindex);
                                                    return(
                                                        (rowindex == 0) ? 
                                                        <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td> 
                                                        :
                                                        (this.state.repeatFieldsLength == rowindex + 1) ?
                                                            <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><i className="fa fa-minus-circle" aria-hidden="true" onClick={(event) => {this.minusFunction(rowIndex)}}></i></td> 
                                                        :
                                                        <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px"}} for="text">{this.repeaterFunction(rowLabel, rowindex, rowIndex)}</td>  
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
            (this.state.repeatFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}</th>                
                    {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}
                    <input type="hidden" id="repeater-hidden" name={this.state.repeatFieldName}  value={this.state.showRowArray.length}></input>
                    <div>
                        <table className="form-table">
                            <thead>
                                <tr>
                                    {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                        {console.log("rpeater rows", rowLabel.data_params)}
                                        return(
                                            (rowindex == 0 || this.state.repeatFieldsLength == rowindex + 1 ) ? 
                                            
                                                <th className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px"}}></th> 
                                            :
                                            <th className="border text-center" style={{fontWeight: "bold", paddingTop:"7px", paddingBottom: "7px"}} for="text">{rowLabel.data_params[0].field_label}</th> 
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
                                                    // console.log('rowindex', rowindex);
                                                        return(
                                                            (rowindex == 0) ? 
                                                            <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td> 
                                                            :
                                                            (this.state.repeatFieldsLength == rowindex + 1) ?
                                                                <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><i className="fa fa-minus-circle" aria-hidden="true" onClick={(event) => {this.minusFunction(rowIndex)}}></i></td> 
                                                            :
                                                            <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px"}} for="text">{this.repeaterFunction(rowLabel, rowindex, rowIndex)}</td>  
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
                <input type="hidden" id="repeater-hidden" name={this.state.repeatFieldName}  value={this.state.showRowArray.length}></input>
                    <div>
                        <table className="form-table">
                            <thead>
                                <tr>
                                    {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                        {console.log("rpeater rows", rowLabel.data_params)}
                                        return(
                                            (rowindex == 0 || this.state.repeatFieldsLength == rowindex + 1 ) ? 
                                            
                                                <th className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px"}}></th> 
                                            :
                                            <th className="border text-center" style={{fontWeight: "bold", paddingTop:"7px", paddingBottom: "7px"}} for="text">{rowLabel.data_params[0].field_label}</th> 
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
                                                    // console.log('rowindex', rowindex);
                                                        return(
                                                            (rowindex == 0) ? 
                                                            <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td> 
                                                            :
                                                            (this.state.repeatFieldsLength == rowindex + 1) ?
                                                                <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px", textAlign: "center", verticalAlign: "middle"}}><i className="fa fa-minus-circle" aria-hidden="true" onClick={(event) => {this.minusFunction(rowIndex)}}></i></td> 
                                                            :
                                                            <td key={rowindex} className="border" style={{paddingTop:"7px", paddingBottom: "7px"}} for="text">{this.repeaterFunction(rowLabel, rowindex, rowIndex)}</td>  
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