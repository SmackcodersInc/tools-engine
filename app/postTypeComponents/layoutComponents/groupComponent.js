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
import WysiwygComponent from '../contentComponents/wysiwygComponent.js';
import FileComponent from '../contentComponents/fileComponent.js';
import OembedComponent from '../contentComponents/oembedComponent.js';
import ImageComponent from '../contentComponents/imageComponent.js';
import GalleryComponent from '../contentComponents/galleryComponent.js';
import GoogleMapComponent from '../jqueryComponents/googleMapComponent.js'

export default class GroupComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
        this.state = {
            field_required:this.props.field_required,
            field_required_alert:this.props.field_required_alert,
            groupFieldLabel: this.props.groupFieldLabel,
            groupFieldInstructions: this.props.groupFieldInstructions,              
            groupFieldPageType: this.props.groupFieldPageType,  
            groupFieldFields: JSON.parse(this.props.groupFieldFields),            
        }  
          
    }

    groupFunction(groupFieldFields){
        return(
            Object.keys(groupFieldFields).map((subGroupFields, indexGroupFields) => {
                return (
                Object.keys(subGroupFields).map((keys, FieldVals) => {
                return(
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-textfield-")) ? <TextComponent textFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-textarea-")) ? <TextAreaComponent textareaFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-number-")) ? <NumberComponent numberFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-range-")) ? <RangeComponent rangeFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-email-")) ? <EmailComponent emailFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-url-")) ? <UrlComponent urlFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-password-")) ? <PasswordComponent passwordFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-postobject-")) ? <PostObjectComponent postobjectFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-user-")) ? <UserComponent userFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-taxonomy-")) ? <TaxonomyComponent taxonomyFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-link-")) ? this.linkFunction(groupFieldFields[subGroupFields]["data_params"]) :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-select-")) ?  <SelectComponent selectFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-relationship-")) ? this.relationalFunction(groupFieldFields[subGroupFields]["data_params"]) :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-checkbox-")) ? <CheckboxComponent checkboxFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-radiobutton-")) ? <RadioButtonComponent radioButtonFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-truefalse-")) ? <TrueFalseComponent trueFalseFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-buttongroup-")) ? <ButtonGroupComponent buttonGroupFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-datepicker-")) ? <DatePickerComponent dateFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-datetimepicker-")) ? <DateTimePickerComponent dateTimeFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-time-")) ? <TimePickerComponent timeFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-colorpicker-")) ? <ColorPickerComponent colorFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-message-")) ? <MessageComponent messageFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-file-")) ? <FileComponent fileFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-oEmbed-")) ? <OembedComponent oembedFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-wysiwyg-")) ? <WysiwygComponent wysiwygFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-image-")) ? <ImageComponent imageFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-gallery-")) ? <GalleryComponent galleryFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    (groupFieldFields[subGroupFields]["id"].includes("tools-engine-innergroup-googlemap-")) ? <GoogleMapComponent googleMapFieldParams={JSON.stringify(groupFieldFields[subGroupFields]["data_params"])} /> :
                    ''
                )
            })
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
                relationalPostValue={groupFields.post_value}
                relationalTaxoValue={groupFields.taxo_value}
                relationalFilterValue={groupFields.filter_values}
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
        {console.log("fieldlabel",this.state)}
        return(
            (this.state.groupFieldPageType === "post") ?
            <div className="tools-engine mb-3" id="text">
              <label style={{fontWeight: "bold"}} for="text">{this.props.groupFieldLabel}{(this.state.field_required) === "1" ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.field_required_alert) === "1" ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.props.groupFieldLabel} value is required</div> : ""}                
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
            <table className="form-table user_sub_group">                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          
                <tr>
                    <th style={{fontWeight: "bold",display:"inherit"}} for="text">{this.props.groupFieldLabel}</th>                
                    {(this.state.groupFieldInstructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.groupFieldInstructions}</p></td> : ""}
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