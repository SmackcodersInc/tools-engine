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
                    (groupFields.id.includes("tools-engine-innergroup-textfield-")) ? <TextComponent textFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-textarea-")) ? <TextAreaComponent textareaFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-number-")) ? <NumberComponent numberFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-range-")) ? <RangeComponent rangeFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-email-")) ? <EmailComponent emailFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-url-")) ? <UrlComponent urlFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-password-")) ? <PasswordComponent passwordFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-postobject-")) ? <PostObjectComponent postobjectFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-user-")) ? <UserComponent userFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-taxonomy-")) ? <TaxonomyComponent taxonomyFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-link-")) ? this.linkFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-select-")) ?  <SelectComponent selectFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-relational-")) ? this.relationalFunction(groupFields) :
                    (groupFields.id.includes("tools-engine-innergroup-checkbox-")) ? <CheckboxComponent checkboxFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-radioButton-")) ? <RadioButtonComponent radioButtonFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-trueFalse-")) ? <TrueFalseComponent trueFalseFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-buttonGroup-")) ? <ButtonGroupComponent buttonGroupFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-datepicker-")) ? <DatePickerComponent dateFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-datetimepicker-")) ? <DateTimePickerComponent dateTimeFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-time-")) ? <TimePickerComponent timeFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-colorpicker-")) ? <ColorPickerComponent colorFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    (groupFields.id.includes("tools-engine-innergroup-message-")) ? <MessageComponent messageFieldParams={JSON.stringify(groupFields.data_params)} /> :
                    ''
                )
            })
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

    render() {
        {console.log("Inside groupp Field")}
        {console.log("fieldlabel",this.props.groupFieldLabel)}
        return(
            (this.state.groupFieldPageType === "post") ?
            <div className="tools-engine mb-3" id="text">
              <label style={{fontWeight: "bold"}} for="text">{this.props.groupFieldLabel}{(this.state.groupFieldFields.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.groupFieldFields.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.groupFieldFields.field_label} value is required</div> : ""}                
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