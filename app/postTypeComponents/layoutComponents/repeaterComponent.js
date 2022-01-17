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
import WysiwygComponent from '../contentComponents/wysiwygComponent.js';
import FileComponent from '../contentComponents/fileComponent.js';
import OembedComponent from '../contentComponents/oembedComponent.js';
import ImageComponent from '../contentComponents/imageComponent.js';
import GalleryComponent from '../contentComponents/galleryComponent.js';

export default class RepeaterComponent extends Component {
    static contextType = AppContext;
    
    constructor(props) {
        super(props);
        this.state = {
            repeaterFieldRequired : this.props.repeatFieldRequired,
            repeaterFieldRequiredAlert : this.props.repeatFieldRequiredAlert,
            repeatFieldLabel: this.props.repeatFieldLabel,
            repeatFieldName: this.props.repeatFieldName,
            repeatFieldInstructions: this.props.repeatFieldInstructions,              
            repeatFieldPageType: this.props.repeatFieldPageType,  
            repeatFieldFields: JSON.parse(this.props.repeatFieldFields),
            repeatFieldsLength: JSON.parse(this.props.repeatFieldFields).length,
            showRowArray: (this.props.repeatRowArray == null || this.props.repeatRowArray == undefined ) ? [] : JSON.parse(this.props.repeatRowArray),
            rep_showAdvancedView:true,
            rep_showAdvancedView_1:true,
            row_index: 0,
            click_row : 0,
        }    
    }
    // async expand_collapas(rowIndex){
    //     var getfieldtype;
    //     var innerfield;
    //     var formData = new FormData();   
    //     // formData.set("action", "removeFieldValue");
    //     formData.set("index",rowIndex);
    // }
   async minusFunction(rowIndex){
        var getfieldtype;
        var innerfield;
        var formData = new FormData();   
        formData.set("action", "removeFieldValue");
        formData.set("index",rowIndex);
        formData.set("securekey", window.smack_tools_engine_object.nonce);
        
        this.state.showRowArray.splice(rowIndex, 1);
        this.state.repeatFieldFields.map(async (fieldLabel, fieldIndex) => {
            if(fieldLabel.id !== undefined)
            {
                getfieldtype = fieldLabel.id.split('-');
                innerfield = getfieldtype[3];
            }
            if(innerfield == 'relationship' || innerfield == 'link') {
                if(fieldIndex !== 0 || this.state.repeatFieldsLength !== fieldIndex + 1){
                    if(fieldLabel.data_params !== undefined && fieldLabel.data_params.field_value !== undefined){
                        var fielddata = JSON.parse(fieldLabel.data_params.field_value);
                        formData.set("field_value", JSON.stringify(fielddata));
                         
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } },
            });           
                if(response.data.message == 'success'){
                    this.state.repeatFieldFields[fieldIndex].data_params.field_value =
                    response.data.fieldvalue;
                }            
        }        
        catch (e) {
            console.log(e)
        }
                }
            }
            }
            else {
                (fieldIndex == 0 || this.state.repeatFieldsLength == fieldIndex + 1) ?    
                ""
                : 
                this.state.repeatFieldFields[fieldIndex].data_params.field_value.splice(rowIndex, 1)
                
            }
        })
        this.setState({ showRowArray: this.state.showRowArray}); 
        this.setState({ repeatFieldFields: this.state.repeatFieldFields}); 
    }

    repeaterFunction(repeaterLabel, repeaterindex, repeaterArrayIndex){
            return(
                (repeaterLabel.id.includes("tools-engine-innerrepeater-textfield")) ? <TextComponent textFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-textarea")) ? <TextAreaComponent textareaFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-number")) ? <NumberComponent numberFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-range")) ? <RangeComponent rangeFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-email")) ? <EmailComponent emailFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-url")) ? <UrlComponent urlFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-password")) ? <PasswordComponent passwordFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-postobject")) ? <PostObjectComponent postobjectFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-user")) ? <UserComponent userFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-taxonomy")) ? <TaxonomyComponent taxonomyFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-link")) ? this.linkFunction(repeaterLabel.data_params,repeaterindex,repeaterArrayIndex):
                (repeaterLabel.id.includes("tools-engine-innerrepeater-select")) ? <SelectComponent selectFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-relationship")) ?  this.relationalFunction(repeaterLabel,repeaterindex,repeaterArrayIndex) :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-checkbox")) ? <CheckboxComponent checkboxFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-radiobutton")) ? <RadioButtonComponent radioButtonFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-truefalse")) ? <TrueFalseComponent trueFalseFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-buttongroup")) ? <ButtonGroupComponent buttonGroupFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-datepicker")) ? <DatePickerComponent dateFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-datetimepicker")) ? <DateTimePickerComponent dateTimeFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-time")) ? <TimePickerComponent timeFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                // (repeaterLabel.id.includes("tools-engine-innerrepeater-colorpicker")) ? <ColorPickerComponent colorFieldParams={JSON.stringify(repeaterLabel.data_params)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-colorpicker")) ? <ColorPickerComponent colorFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-message")) ? <MessageComponent messageFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-file")) ? <FileComponent fileFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-oEmbed")) ? <OembedComponent oembedFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-wysiwyg")) ? <WysiwygComponent wysiwygFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-image")) ? <ImageComponent imageFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
                (repeaterLabel.id.includes("tools-engine-innerrepeater-gallery")) ? <GalleryComponent galleryFieldParams={this.resultFunction(repeaterLabel.data_params, repeaterindex, repeaterArrayIndex)} /> :
    
                ""  
            )  
    }
    
    resultFunction(repeaterData, repeaterIndex, repeaterArrayIndex){        
        var testarray = {};
        var choices = [];
        var url = [];
        testarray = JSON.parse(this.props.repeatFieldFields)[repeaterIndex].data_params;
        testarray.field_name = testarray.field_name + "__" + repeaterArrayIndex;
        var value = JSON.parse(this.props.repeatFieldFields)[repeaterIndex].data_params.field_value;
        var default_value = JSON.parse(this.props.repeatFieldFields)[repeaterIndex].data_params.default_value;
        var default_params = JSON.parse(this.props.repeatFieldFields)[repeaterIndex].data_params.default_params;
        var id = this.state.repeatFieldFields[repeaterIndex].id;
        var getfieldtype = id.split('-');
        var innerfield = getfieldtype[3];
       
        if(Array.isArray(value)) {
            if(value.length) {                
                if(value[repeaterArrayIndex] !== undefined || (innerfield == 'checkbox' && Array.isArray(value[0]) == false)) {                    
                    if(innerfield == 'gallery') {
                        url = this.state.repeatFieldFields[repeaterIndex].data_params.image_source;
                        if(url.length) {
                            testarray.image_source = url[repeaterArrayIndex];
                        }
                            testarray.field_value = value[repeaterArrayIndex];  
                    }
                    else if(innerfield == 'image') {
                        url = this.state.repeatFieldFields[repeaterIndex].data_params.field_url;
                        if(url.length){
                            testarray.field_url = url[repeaterArrayIndex];
                        }
                        testarray.field_value = testarray.field_id[repeaterArrayIndex];  
                    }
                    else if(innerfield == 'buttongroup'){
                        choices = repeaterData.field_params;
                        choices.map((lists) => 
                        value[repeaterArrayIndex] == lists['label'] ? lists['selected'] = true :
                        lists['selected'] = false);
                        testarray.field_params = repeaterData.field_params;
                        testarray.field_value = value[repeaterArrayIndex];
                    }
                    else if(innerfield == 'file'){
                        testarray.file_name = repeaterData.file_name[repeaterArrayIndex];
                        testarray.file_link = repeaterData.file_link[repeaterArrayIndex];
                        testarray.file_size = repeaterData.file_size[repeaterArrayIndex];
                        testarray.file_title = repeaterData.file_title[repeaterArrayIndex];
                        testarray.field_value = value[repeaterArrayIndex];
                    }
                    else if(innerfield == 'oEmbed'){
                        testarray.field_frame = repeaterData.field_frame[repeaterArrayIndex];
                        testarray.field_value = value[repeaterArrayIndex];
                    }
                    else if(innerfield == 'radiobutton' || innerfield == 'user' || testarray.field_value[0].constructor === Array){
                        testarray.field_value = value[repeaterArrayIndex];
                    }
                    else if(innerfield == 'truefalse'){
                        testarray.field_check = repeaterData.field_check[repeaterArrayIndex];
                        testarray.field_value = repeaterData.field_value[repeaterArrayIndex];
                    }
                    else if(innerfield == 'checkbox'){
                        if(Array.isArray(value[0])){
                            testarray.field_value = value[repeaterArrayIndex];
                        }
                        else if(Array.isArray(value[0]) == false){
                            testarray.field_value = [value[0]];
                        }
                        else{
                            testarray.field_value = [value[repeaterArrayIndex]];
                        }
                       
                    }
                    else{
                        testarray.field_value = value[repeaterArrayIndex];
                    }
                }
                else {     
                    if(repeaterData.field_null !== undefined && repeaterData.field_null == ''){
                        if(innerfield == 'postobject' || innerfield == 'user') {
                            if(repeaterData.field_params[0]['options'] !== undefined ) {
                                var firstlevel = repeaterData.field_params[0]['options'];
                                if(firstlevel[0] !== undefined){
                                    testarray.field_value[0] = firstlevel[0];
                                }
                            }
                        }
                    }
                    else {
                        //Set default value for repeater inner fields
                        if (default_value !== undefined || default_params !== undefined){
                        if (innerfield == 'buttongroup'){
                                testarray.field_params = default_params;
                                testarray.field_value = default_value;
                            }
                            else if (innerfield == "truefalse"){
                                testarray.field_value = default_value;
                                testarray.field_check = default_value;
                            }
                            else{
                                testarray.field_value = default_value;
                            }
                        }
                        if(innerfield == 'file'){
                            testarray.file_name = '';
                            testarray.file_link = '';
                            testarray.file_size = '';
                            testarray.file_title = '';
                            // testarray.file_types = [];
                            testarray.field_value = '';
                        }
                        if(innerfield == 'oEmbed'){
                            testarray.field_frame = '';
                        }
                        if(innerfield == 'taxonomy'){
                            testarray.field_value = [];
                        }
                        // if(innerfield == 'truefalse') {
                        //     testarray.field_check = false;
                        // }
                        // /*After post update,add row button field value have old data to avoid this
                        // below code was added */
                        // if(innerfield == 'checkbox') {
                        //     testarray.field_value = [];
                        // }
                    }
                }
            }
            else {                
                //Set default value
                if(innerfield == 'checkbox' || innerfield == 'taxonomy' || innerfield == 'gallery') {
                    testarray.field_value = [];
                }
                else if (innerfield == 'image') {
                    testarray.field_value = testarray.field_id[repeaterArrayIndex];  
                }
                else if (innerfield == 'select'){
                    testarray.field_value = default_value;  
                }
                else {
                    testarray.field_value = '';
                }
            }
        }        
        if(innerfield == 'image') {
            url = this.state.repeatFieldFields[repeaterIndex].data_params.field_url;
            if(url[repeaterArrayIndex] !== undefined){
                if(url.length){
                    testarray.field_url = url[repeaterArrayIndex];
                }
                testarray.field_value = testarray.field_id[repeaterArrayIndex];
            }
            else{
                testarray.file_name = '';
                testarray.field_id = '';
                testarray.field_url = '';
                testarray.field_value = '';  
            }
        }
        return JSON.stringify(testarray);
    }

    linkFunction(repeaterData, repeaterIndex, repeaterArrayIndex){
        return(
            <LinkComponent
                linkFieldName={repeaterData.field_name + "__" + repeaterArrayIndex}
                linkFieldLabel={repeaterData.field_label}
                linkFieldValue={repeaterData.field_value}
                linkrepeaterIndex = {repeaterArrayIndex}
                linkFieldInstructions={repeaterData.field_instructions}
                linkFieldOptions={repeaterData.field_options}
                linkFieldPageType={repeaterData.field_page_type}
            />
        )
    }

    relationalFunction(repeaterData, repeaterIndex, repeaterArrayIndex){
        return(
            <RelationalComponent
                relationalFieldName={repeaterData.data_params.field_name + "__" + repeaterArrayIndex}
                relationalFieldLabel={repeaterData.data_params.field_label}
                relationalPostValue={repeaterData.data_params.post_value}
                relationalTaxoValue={repeaterData.data_params.taxo_value}
                relationalFilterValue={repeaterData.data_params.filter_values}
                relationalrepeaterIndex = {repeaterArrayIndex}
                relationalFieldOptions={repeaterData.data_params.field_options}
                relationalFieldTaxos={repeaterData.data_params.field_taxos}
                relationalFieldFilters={repeaterData.data_params.field_filters}
                relationalFieldInstructions={repeaterData.data_params.field_instructions}
                relationalFieldMaximumPosts={repeaterData.data_params.field_maximum_posts}
                relationalFieldMinimumPosts={repeaterData.data_params.field_minimum_posts}
                relationalFieldPageType={repeaterData.data_params.field_page_type}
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
        return(
            (this.state.repeatFieldPageType === "post") ?
            <div className="tools-engine mb-3" id="text">
                <label style={{fontWeight: "bold"}}  for="text">{this.props.repeatFieldLabel}{(this.state.repeaterFieldRequired) === true ? <span style={{color: "red"}}> *</span> : ""} </label>
                 {/* <span>  
                            {(!this.state.rep_showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({rep_showAdvancedView: true});}}><label style={{fontWeight: "bold"}}  for="text">{this.props.repeatFieldLabel}{(this.state.repeaterFieldRequired) === true ? <span style={{color: "red"}}> *</span> : ""} </label>&nbsp;&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3 pull-right"></i><br></br></span>
                            : (this.state.rep_showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({rep_showAdvancedView: false}); }}><label style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}{(this.state.repeaterFieldRequired) === true ? <span style={{color: "red"}}> *</span> : ""} </label>&nbsp;&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3 pull-right"></i> <br></br></span>
                            : ""}
                            </span> */}
                            
               {/* <label style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}{(this.state.repeaterFieldRequired) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>          */}
               {(this.state.repeaterFieldRequiredAlert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.repeatFieldLabel} value is required</div> : ""}               
                {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}
                <input type="hidden" id="repeater-hidden" name={this.state.repeatFieldName}  value={this.state.showRowArray.length}></input>
                {(this.state.rep_showAdvancedView) ?
                <div>
                    <table className="form-table rep_table">
                        <thead className="rep_thead">
                            <tr className="rep_tr">
                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                    return(
                                        (rowindex == 0 || this.state.repeatFieldsLength == rowindex + 1 ) ? 
                                            <th className="border repeated_Component_icons rep_th" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px"}}></th> 
                                        :
                                        <th className="border text-center rep_th" style={{fontWeight: "bold", paddingTop:"7px", paddingBottom: "7px"}} for="text">{rowLabel.data_params.field_label}</th> 
                                    )
                                })}
                            </tr>
                        </thead>

                        <tbody className="rep_tbody"> 
                            {( this.state.showRowArray.length > 0) ?  
                                    this.state.showRowArray.map((rowArray, rowIndex) => {
                                        return(
                                            <tr key={rowIndex} className="rep_tr">
                                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                                    return(
                                                        (rowindex == 0) ? 
                                                        // <td id={rowindex+1} className="border repeated_Component_icons rep_td" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td> 
                                                        (!this.state.rep_showAdvancedView_1) ?
                                                        <td key={rowindex} onClick={(event)=>{this.setState({rep_showAdvancedView_1: true});}} className={`border repeated_Component_icons rep_td table_data_${rowIndex}`}   style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td>
                                                    : (this.state.rep_showAdvancedView_1) ?
                                                    <td key={rowindex} onClick={(event)=>{ this.setState({rep_showAdvancedView_1: false}); }} className={`border repeated_Component_icons rep_td table_data_${rowIndex}`} style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td>
                                                    : ""
                                                    :
                                                    (this.state.repeatFieldsLength == rowindex + 1) ?
                                                        <td key={rowindex} className="border repeated_Component_icons rep_td" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><i className="fa fa-minus-circle" aria-hidden="true" onClick={(event) => {this.minusFunction(rowIndex)}}></i></td> 
                                                    :

                                                        
                                                    (this.state.rep_showAdvancedView_1) ?
                                                    <td key={rowindex} className="border rep_td" style={{paddingTop:"7px", paddingBottom: "7px"}} for="text">{this.repeaterFunction(rowLabel, rowindex, rowIndex)}</td>  
                                                    :""
                                                    )
                                                }) } 
                                            </tr>
                                        )
                                    })   
                            : "" }
                        </tbody>     
                    </table>
                </div>
                :""}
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
                {/* <span>  
                            {(!this.state.rep_showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({rep_showAdvancedView: true});}}><label style={{fontWeight: "bold"}}  for="text">{this.props.repeatFieldLabel}{(this.state.repeaterFieldRequired) === true ? <span style={{color: "red"}}> *</span> : ""} &nbsp;&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3 pull-right"></i></label><br></br></span>
                            : (this.state.rep_showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({rep_showAdvancedView: false}); }}><label style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}{(this.state.repeaterFieldRequired) === true ? <span style={{color: "red"}}> *</span> : ""} &nbsp;&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3 pull-right"></i></label> <br></br></span>
                            : ""}
                            </span> */}
                {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}     
                <input type="hidden" id="repeater-hidden" name={this.state.repeatFieldName}  value={this.state.showRowArray.length}></input>
                {(this.state.rep_showAdvancedView) ?
                <div>
                    <table className="form-table rep_table">
                        <thead className="rep_thead">
                            <tr className="rep_tr">
                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                    return(
                                        (rowindex == 0 || this.state.repeatFieldsLength == rowindex + 1 ) ? 
                                            <th className="border repeated_Component_icons rep_th" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px"}}></th> 
                                        :
                                        <th className="border text-center rep_th" style={{fontWeight: "bold", paddingTop:"7px", paddingBottom: "7px"}} for="text">{rowLabel.data_params.field_label}</th> 
                                    )
                                })}
                            </tr>
                        </thead>

                        <tbody className="rep_tbody"> 
                            {( this.state.showRowArray.length > 0) ?  
                                    this.state.showRowArray.map((rowArray, rowIndex) => { 
                                        return(
                                            <tr key={rowIndex} className={`rep_tr tr_${rowIndex+1}`} >
                                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                                    return(
                                                        (rowindex == 0) ? 
                                                        (!this.state.rep_showAdvancedView_1) ?
                                                                <td key={rowindex} onClick={(event)=>{ 
                                                                    this.setState({rep_showAdvancedView_1: true}); 
                                                                }} className={`border repeated_Component_icons rep_td table_data_${rowIndex}`} id="foo" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td>
                                                            : (this.state.rep_showAdvancedView_1) ?
                                                            <td key={rowindex} onClick={(event)=>{ 
                                                                this.setState({rep_showAdvancedView_1: false}); 
                                                            }} className={`border repeated_Component_icons rep_td table_data_${rowIndex}`} style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td>
                                                            : ""
                                                        // <td key={rowindex} className="border repeated_Component_icons rep_td" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td> 
                                                        :
                                                        (this.state.repeatFieldsLength == rowindex + 1) ?
                                                            <td key={rowindex} className="border repeated_Component_icons rep_td" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><i className="fa fa-minus-circle" aria-hidden="true" onClick={(event) => {this.minusFunction(rowIndex)}}></i></td> 
                                                        :
                                                        (this.state.rep_showAdvancedView_1)  ?
                                                        <td key={rowindex} className="border rep_td" style={{paddingTop:"7px", paddingBottom: "7px"}} for="text">{this.repeaterFunction(rowLabel, rowindex, rowIndex)}</td>  
                                                        :""
                                                    )
                                                }) } 
                                            </tr>
                                        )
                                    })   
                            : "" }
                        </tbody>     
                    </table>
                </div> :""}
                    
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
                {/* <span>  
                            {(!this.state.rep_showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({rep_showAdvancedView: true});}}><th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel} &nbsp;&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3 pull-right"></i></th></span>
                            : (this.state.rep_showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({rep_showAdvancedView: false}); }}><th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel} &nbsp;&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3 pull-right"></i></th></span>
                            : ""}
                            </span> */}
                    <th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel} </th>                
                    {(this.state.repeatFieldInstructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.repeatFieldInstructions} ram</p></td> : ""}
                    <td>
                        <input type="hidden" id="repeater-hidden" name={this.state.repeatFieldName}  value={this.state.showRowArray.length}></input>
                        {(this.state.rep_showAdvancedView) ?
                <div>
                    <table className="form-table rep_table user_repeater">
                        <thead className="rep_thead">
                            <tr className="rep_tr">
                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                    return(
                                        (rowindex == 0 || this.state.repeatFieldsLength == rowindex + 1 ) ? 
                                            <th className="border repeated_Component_icons rep_th" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px"}}></th> 
                                        :
                                        <th className="border text-center rep_th" style={{fontWeight: "bold", paddingTop:"7px", paddingBottom: "7px"}} for="text">{rowLabel.data_params.field_label}</th> 
                                    )
                                })}
                            </tr>
                        </thead>

                        <tbody className="rep_tbody"> 
                            {( this.state.showRowArray.length > 0) ?  
                                    this.state.showRowArray.map((rowArray, rowIndex) => {
                                        return(
                                            <tr key={rowIndex} className="rep_tr">
                                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                                    return(
                                                        (rowindex == 0) ? 
                                                        // <td key={rowindex} className="border repeated_Component_icons rep_td" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td> 
                                                        (!this.state.rep_showAdvancedView_1) ?
                                                                <td key={rowindex} onClick={(event)=>{ 
                                                                    this.setState({rep_showAdvancedView_1: true}); 
                                                                }} className={`border repeated_Component_icons rep_td table_data_${rowIndex}`} id="foo" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td>
                                                            : (this.state.rep_showAdvancedView_1) ?
                                                            <td key={rowindex} onClick={(event)=>{ 
                                                                this.setState({rep_showAdvancedView_1: false}); 
                                                            }} className={`border repeated_Component_icons rep_td table_data_${rowIndex}`} style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td>
                                                            : ""
                                                        :
                                                        (this.state.repeatFieldsLength == rowindex + 1) ?
                                                            <td key={rowindex} className="border repeated_Component_icons rep_td" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><i className="fa fa-minus-circle" aria-hidden="true" onClick={(event) => {this.minusFunction(rowIndex)}}></i></td> 
                                                        :
                                                        (this.state.rep_showAdvancedView_1) ?
                                                        <td key={rowindex} className="border rep_td" style={{paddingTop:"7px", paddingBottom: "7px"}} for="text">{this.repeaterFunction(rowLabel, rowindex, rowIndex)}</td>  
                                                        :""
                                                    )
                                                }) } 
                                            </tr>
                                        )
                                    })   
                            : "" }
                        </tbody>     
                    </table>
                    {/* <p>Ramachandiran smackcoders</p> */}
                </div> :""}
                    
                <div className="float-right">    
                    <button 
                        type="button" 
                        style={{backgroundColor: "#00a699",color: "white"}}
                        // className="btn btn-light btn-sm border float-right text-center" 
                        className="btn btn-light btn-sm border ramaa" 
                        onClick={(event)=>{ 
                            this.state.showRowArray.push(0);
                            this.setState({ showRowArray: this.state.showRowArray}); 
                        }
                    } 
                    >
                        Add Row
                    </button>    
                </div>
                    </td>
                </tr>
            </table>
            :
            (this.state.repeatFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                <span>  
                            {(!this.state.rep_showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({rep_showAdvancedView: true});}}><th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel} &nbsp;&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3 pull-right"></i></th><br></br></span>
                            : (this.state.rep_showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({rep_showAdvancedView: false}); }}><th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel} &nbsp;&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3 pull-right"></i></th> <br></br></span>
                            : ""}
                            </span>
                {/* <th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}</th>  */}
                {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}
                    <td>
                    <input type="hidden" id="repeater-hidden" name={this.state.repeatFieldName}  value={this.state.showRowArray.length}></input>
                    {(this.state.rep_showAdvancedView) ?
                <div>
                    <table className="form-table rep_table">
                        <thead className="rep_thead">
                            <tr className="rep_tr">
                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                    return(
                                        (rowindex == 0 || this.state.repeatFieldsLength == rowindex + 1 ) ? 
                                            <th className="border repeated_Component_icons rep_th" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "10px"}}></th> 
                                        :
                                        <th className="border text-center rep_th" style={{fontWeight: "bold", paddingTop:"7px", paddingBottom: "7px"}} for="text">{rowLabel.data_params.field_label}</th> 
                                    )
                                })}
                            </tr>
                        </thead>

                        <tbody className="rep_tbody"> 
                            {( this.state.showRowArray.length > 0) ?  
                                    this.state.showRowArray.map((rowArray, rowIndex) => {
                                        return(
                                            <tr key={rowIndex} className="rep_tr">
                                                {this.state.repeatFieldFields.map((rowLabel, rowindex) => {
                                                    return(
                                                        (rowindex == 0) ? 
                                                        // <td id={rowindex+1} className="border repeated_Component_icons rep_td" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td> 
                                                        (!this.state.rep_showAdvancedView_1) ?
                                                        <td key={rowindex} onClick={(event)=>{this.setState({rep_showAdvancedView_1: true});}} className={`border repeated_Component_icons rep_td table_data_${rowIndex}`}   style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td>
                                                    : (this.state.rep_showAdvancedView_1) ?
                                                    <td key={rowindex} onClick={(event)=>{ this.setState({rep_showAdvancedView_1: false}); }} className={`border repeated_Component_icons rep_td table_data_${rowIndex}`} style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><span>{rowIndex + 1}</span></td>
                                                    : ""
                                                    :
                                                    (this.state.repeatFieldsLength == rowindex + 1) ?
                                                        <td key={rowindex} className="border repeated_Component_icons rep_td" style={{paddingTop:"7px", paddingBottom: "7px", maxWidth: "100%", textAlign: "center", verticalAlign: "middle"}}><i className="fa fa-minus-circle" aria-hidden="true" onClick={(event) => {this.minusFunction(rowIndex)}}></i></td> 
                                                    :  
                                                    (this.state.rep_showAdvancedView_1) ?
                                                    <td key={rowindex} className="border rep_td" style={{paddingTop:"7px", paddingBottom: "7px"}} for="text">{this.repeaterFunction(rowLabel, rowindex, rowIndex)}</td>  
                                                    :""
                                                    )
                                                }) } 
                                            </tr>
                                        )
                                    })   
                            : "" }
                        </tbody>     
                    </table>
                </div> :""}
                    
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
                    </td>
                </tr>
            </table>
            :
            <div>
                
            </div>
        )
    }
}
