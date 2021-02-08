import React, { Component } from 'react';
import { AppContext } from '../../context.js';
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

export default class GroupComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            groupFieldLabel: this.props.groupFieldLabel,
            groupFieldInstructions: this.props.groupFieldInstructions,              
            groupFieldPageType: this.props.groupFieldPageType,  
            groupFieldFields: JSON.parse(this.props.groupFieldFields),              
        }    
    }

    groupFunction(groupFieldFields){
      
        return(
            groupFieldFields.map((groupFields, indexGroupFields) => {
                return(
                    (groupFields.id.includes("tools-engine-innergroup-textfield-")) ? this.textFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-textarea-")) ? this.textareaFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-number-")) ? this.numberFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-range-")) ? this.rangeFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-email-")) ? this.emailFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-url-")) ? this.urlFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-password-")) ? this.passwordFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-postobject-")) ? this.postobjectFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-user-")) ? this.userFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-taxonomy-")) ? this.taxonomyFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-link-")) ? this.linkFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-select-")) ? this.selectFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-relational-")) ? this.relationalFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-checkbox-")) ? this.checkboxFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-radioButton-")) ? this.radioButtonFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-trueFalse-")) ? this.trueFalseFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-buttonGroup-")) ? this.buttonGroupFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-datepicker-")) ? this.datepickerFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-dateTime-")) ? this.dateTimeFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-time-")) ? this.timeFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-color-")) ? this.colorFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-message-")) ? this.messageFunction(groupFields) :
                    ''
                )
            })
        )
    }

    textFunction(groupFields){
        return(
            <TextComponent
                textFieldParams={JSON.stringify(groupFields.data_params)}
                // textFieldName={groupFields.field_name}
                // textFieldLabel={groupFields.field_label}
                // textFieldValue={groupFields.field_value}
                // textFieldPlaceholder={groupFields.field_placeholder}
                // textFieldInstructions={groupFields.field_instructions}
                // textFieldPrepend={groupFields.field_prepend}
                // textFieldAppend={groupFields.field_append}
                // textFieldPageType={groupFields.field_page_type}
                // textFieldLimit={groupFields.field_limit}
            />
        )
    }

    textareaFunction(groupFields){
        return(
            <TextAreaComponent
                textareaFieldParams={JSON.stringify(groupFields.data_params)}
                // textareaFieldName={groupFields.field_name}
                // textareaFieldLabel={groupFields.field_label}
                // textareaFieldValue={groupFields.field_value}
                // textareaFieldPlaceholder={groupFields.field_placeholder}
                // textareaFieldInstructions={groupFields.field_instructions}
                // textareaFieldPageType={groupFields.field_page_type}
                // textareaFieldLimit={groupFields.limit}
                // textareaFieldRows={groupFields.rows}
            />
        )
    }

    numberFunction(groupFields){
        return(
            <NumberComponent
                numberFieldParams={JSON.stringify(groupFields.data_params)}
                // numberFieldName={groupFields.field_name}
                // numberFieldLabel={groupFields.field_label}
                // numberFieldValue={groupFields.field_value}
                // numberFieldPlaceholder={groupFields.field_placeholder}
                // numberFieldInstructions={groupFields.field_instructions}
                // numberFieldPrepend={groupFields.field_prepend}
                // numberFieldAppend={groupFields.field_append}
                // numberFieldPageType={groupFields.field_page_type}
            />
        )
    }

    rangeFunction(groupFields){
        return(
            <RangeComponent
                rangeFieldParams={JSON.stringify(groupFields.data_params)}
                // rangeFieldName={groupFields.field_name}
                // rangeFieldLabel={groupFields.field_label}
                // rangeFieldValue={groupFields.field_value}
                // rangeFieldInstructions={groupFields.field_instructions}
                // rangeFieldPrepend={groupFields.field_prepend}
                // rangeFieldAppend={groupFields.field_append}
                // rangeFieldPageType={groupFields.field_page_type}
            />
        )
    }

    emailFunction(groupFields){
        return(
            <EmailComponent
                emailFieldParams={JSON.stringify(groupFields.data_params)}
                // emailFieldName={groupFields.field_name}
                // emailFieldLabel={groupFields.field_label}
                // emailFieldValue={groupFields.field_value}
                // emailFieldPlaceholder={groupFields.field_placeholder}
                // emailFieldInstructions={groupFields.field_instructions}
                // emailFieldPrepend={groupFields.field_prepend}
                // emailFieldAppend={groupFields.field_append}
                // emailFieldPageType={groupFields.field_page_type}
            />
        )
    }

    urlFunction(groupFields){
        return(
            <UrlComponent
                urlFieldParams={JSON.stringify(groupFields.data_params)}
                // urlFieldName={groupFields.field_name}
                // urlFieldLabel={groupFields.field_label}
                // urlFieldValue={groupFields.field_value}
                // urlFieldPlaceholder={groupFields.field_placeholder}
                // urlFieldInstructions={groupFields.field_instructions}
                // urlFieldPageType={groupFields.field_page_type}
            />
        )
    }

    passwordFunction(groupFields){
        return(
            <PasswordComponent
                passwordFieldParams={JSON.stringify(groupFields.data_params)}
                // passwordFieldName={groupFields.field_name}
                // passwordFieldLabel={groupFields.field_label}
                // passwordFieldValue={groupFields.field_value}
                // passwordFieldPlaceholder={groupFields.field_placeholder}
                // passwordFieldInstructions={groupFields.field_instructions}
                // passwordFieldPrepend={groupFields.field_prepend}
                // passwordFieldAppend={groupFields.field_append}
                // passwordFieldPageType={groupFields.field_page_type}
            />
        )
    }

    postobjectFunction(groupFields){
        return(
            <PostObjectComponent
                postobjectFieldParams = {JSON.stringify(groupFields.data_params)}
                // postobjectFieldName={groupFields.field_name}
                // postobjectFieldLabel={groupFields.field_label}
                // postobjectFieldValue={groupFields.field_value}
                // postobjectFieldInstructions={groupFields.field_instructions}
                // postobjectFieldOptions={groupFields.field_options}
                // postobjectFieldPageType={groupFields.field_page_type}
            />
        )
    }

    userFunction(groupFields){
        return(
            <UserComponent
                userFieldName={groupFields.field_name}
                userFieldLabel={groupFields.field_label}
                userFieldValue={groupFields.field_value}
                userFieldInstructions={groupFields.field_instructions}
                userFieldOptions={groupFields.field_options}
                userFieldPageType={groupFields.field_page_type}
            />
        )
    }

    taxonomyFunction(groupFields){
        return(
            <TaxonomyComponent
                taxonomyFieldName={groupFields.field_name}
                taxonomyFieldLabel={groupFields.field_label}
                taxonomyFieldValue={groupFields.field_value}
                taxonomyFieldOptions={groupFields.field_options}
                taxonomyFieldInstructions={groupFields.field_instructions}
                taxonomyFieldPageType={groupFields.field_page_type}
            />
        )
    }

    linkFunction(groupFields){
        return(
            <LinkComponent
                linkFieldName={groupFields.field_name}
                linkFieldLabel={groupFields.field_label}
                linkFieldValue={groupFields.field_value}
                linkFieldInstructions={groupFields.field_instructions}
                linkFieldOptions={groupFields.field_options}
                linkFieldPageType={groupFields.field_page_type}
            />
        )
    }

    selectFunction(groupFields){
        return(
            <SelectComponent
                selectFieldParams={JSON.stringify(groupFields.data_params)}
                // selectFieldName={groupFields.field_name}
                // selectFieldLabel={groupFields.field_label}
                // selectFieldValue={groupFields.field_value}
                // selectFieldOptions={groupFields.field_options}
                // selectFieldInstructions={groupFields.field_instructions}
                // selectFieldPageType={groupFields.field_page_type}
            />
        )
    }

    relationalFunction(groupFields){
        return(
            <RelationalComponent
                relationalFieldName={groupFields.field_name}
                relationalFieldLabel={groupFields.field_label}
                relationalFieldValue={groupFields.field_value}
                relationalFieldOptions={groupFields.field_options}
                relationalFieldTaxos={groupFields.field_taxos}
                relationalFieldFilters={groupFields.field_filters}
                relationalFieldInstructions={groupFields.field_instructions}
                relationalFieldMaximumPosts={groupFields.field_maximum_posts}
                relationalFieldPageType={groupFields.field_page_type}
            />
        )
    }

    checkboxFunction(groupFields){
        return(
            <CheckboxComponent
                checkboxFieldParams = {JSON.stringify(groupFields.data_params)}
                // checkboxFieldName={groupFields.field_name}
                // checkboxFieldLabel={groupFields.field_label}
                // checkboxFieldValue={groupFields.field_value}
                // checkboxFieldOptions={groupFields.field_options}
                // checkboxFieldInstructions={groupFields.field_instructions}
                // checkboxFieldLayout={groupFields.field_layout}
                // checkboxFieldPageType={groupFields.field_page_type}
            />
        )
    }

    radioButtonFunction(groupFields){
        return(
            <RadioButtonComponent
                radioButtonFieldParams = {JSON.stringify(groupFields.data_params)}
                // radioButtonFieldName={groupFields.field_name}
                // radioButtonFieldLabel={groupFields.field_label}
                // radioButtonFieldValue={groupFields.field_value}
                // radioButtonFieldOptions={groupFields.field_options}
                // radioButtonFieldInstructions={groupFields.field_instructions}
                // radioButtonFieldLayout={groupFields.field_layout}
                // radioButtonFieldPageType={groupFields.field_page_type}
            />
        )
    }

    trueFalseFunction(groupFields){
        return(
            <TrueFalseComponent
                //trueFalseFieldParams = {JSON.stringify(groupFields.data_params)}
                trueFalseFieldName={groupFields.field_name}
                trueFalseFieldLabel={groupFields.field_label}
                trueFalseFieldValue={groupFields.field_value}
                trueFalseFieldInstructions={groupFields.field_instructions}
                trueFalseFieldMessage={groupFields.field_message}
                trueFalseFieldPageType={groupFields.field_page_type}
            />
        )
    }

    buttonGroupFunction(groupFields){
        return(
            <ButtonGroupComponent
                //buttonGroupFieldParams = {JSON.stringify(groupFields.data_params)}
                buttonGroupFieldName={groupFields.field_name}
                buttonGroupFieldLabel={groupFields.field_label}
                buttonGroupFieldValue={groupFields.field_value}
                buttonGroupFieldInstructions={groupFields.field_instructions}
                buttonGroupFieldOptions={groupFields.field_options}
                buttonGroupFieldPageType={groupFields.field_page_type}
            />
        )
    }

    datepickerFunction(groupFields){
        return(
            <DatePickerComponent
                dateFieldParams = {JSON.stringify(groupFields.data_params)}
                // dateFieldName={groupFields.field_name}
                // dateFieldLabel={groupFields.field_label}
                // dateFieldValue={groupFields.field_value}
                // dateFieldDisplayFormat={groupFields.field_display_format}
                // dateFieldInstructions={groupFields.field_instructions}
                // dateFieldPageType={groupFields.field_page_type}
            />
        )
    }

    dateTimeFunction(groupFields){
        return(
            <DateTimePickerComponent
                dateTimeFieldParams = {JSON.stringify(groupFields.data_params)}
                // dateTimeFieldName={groupFields.field_name}
                // dateTimeFieldLabel={groupFields.field_label}
                // dateTimeFieldValue={groupFields.field_value}
                // dateTimeFieldDisplayType={groupFields.field_display_type}
                // dateTimeFieldInstructions={groupFields.field_instructions}
                // dateTimeFieldDisplayDate={groupFields.field_display_date}
                // dateTimeFieldDisplayTime={groupFields.field_display_time}
                // dateTimeFieldPageType={groupFields.field_page_type}
            />
        )
    }

    timeFunction(groupFields){
        return(
            <TimePickerComponent
                timeFieldParams = {JSON.stringify(groupFields.data_params)}
                // timeFieldName={groupFields.field_name}
                // timeFieldLabel={groupFields.field_label}
                // timeFieldValue={groupFields.field_value}
                // timeFieldDisplayFormat={groupFields.field_display_format}
                // timeFieldInstructions={groupFields.field_instructions}
                // timeFieldPageType={groupFields.field_page_type}
            />
        )
    }

    colorFunction(groupFields){
        return(
            <ColorPickerComponent 
                colorFieldParams = {JSON.stringify(groupFields.data_params)}
                // colorFieldName={groupFields.field_name}
                // colorFieldLabel={groupFields.field_label}
                // colorFieldValue={groupFields.field_value}
                // colorFieldInstructions={groupFields.field_instructions}
                // colorFieldPageType={groupFields.field_page_type}
            />
        )
    }

    messageFunction(groupFields){
        return(
            <MessageComponent
                messageFieldParams = {JSON.stringify(groupFields.data_params)}
                // messageFieldLabel={groupFields.field_label}
                // messageFieldValue={groupFields.field_value}
                // messageFieldEscapeHtml={groupFields.field_escape_html}
                // messageFieldPageType={groupFields.field_page_type}
            />
        )
    }

    render() {
        {console.log("Inside group Field")}
        return(
            (this.state.groupFieldPageType === "post") ?
            <div className="tools-engine mb-3" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.groupFieldLabel}</label><br></br>                
                {(this.state.groupFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.groupFieldInstructions}</p> : ""}
                   {/* <div style={{border: "1px solid blue", width: "200px", height: "80px"}}></div>       */}
                    <div className="border col-md-12">
                        {this.groupFunction(this.state.groupFieldFields)}   
                    </div>      
            </div>
            :
            (this.state.groupFieldPageType === "taxonomy") ?
            <div className="tools-engine mb-3" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.groupFieldLabel}</label>               
                {(this.state.groupFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.groupFieldInstructions}</p> : ""}   
                <div className="border col-md-12">
                    {this.groupFunction(this.state.groupFieldFields)}   
                </div>   
            </div>
            :
            (this.state.groupFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="text">{this.props.groupFieldLabel}</th>                
                    {(this.state.groupFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.groupFieldInstructions}</p> : ""}
                </tr>
                <tr>
                    <td className="border col-md-12">
                        {this.groupFunction(this.state.groupFieldFields)}  
                    </td>
                </tr>
            </table>
            :
            (this.state.groupFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="text">{this.props.groupFieldLabel}</th> <br></br>
                    {(this.state.groupFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.groupFieldInstructions}</p> : ""}
                </tr>
                <tr>
                    <td className="border col-md-12">
                        {this.groupFunction(this.state.groupFieldFields)}  
                    </td>
                </tr>
            </table>
            :
            <div>
                
            </div>
        )
    }
}