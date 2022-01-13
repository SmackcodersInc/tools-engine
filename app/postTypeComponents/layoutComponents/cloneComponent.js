import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import TextComponent from '../basicComponents/textComponent.js';
import TextAreaComponent from '../basicComponents/textareaComponent.js';
import EmailComponent from '../basicComponents/emailComponent.js';
import NumberComponent from '../basicComponents/numberComponent.js';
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

export default class CloneComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
        this.state = { 
            cloneFieldLabel: this.props.cloneFieldLabel,
            cloneFieldName: this.props.cloneFieldName,
            cloneFieldInstructions: this.props.cloneFieldInstructions,              
            cloneFieldPageType: this.props.cloneFieldPageType,
            cloneFieldDisplay: this.props.cloneFieldDisplay,  
            cloneFieldFields: JSON.parse(this.props.cloneFieldFields),  
            
        }    
    }

    cloneFunction(cloneFieldFields){
       
        return(
            Object.keys(cloneFieldFields).map((cloneFields, indexcloneFields) => {
                return (
                    Object.keys(cloneFields).map((keys, FieldVals) => {
                
                return(
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-textarea")) ? <TextAreaComponent textareaFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-textfield")) ? <TextComponent textFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-number")) ? <NumberComponent numberFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-range")) ? <RangeComponent rangeFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-email")) ? <EmailComponent emailFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-url")) ? <UrlComponent urlFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-password")) ? <PasswordComponent passwordFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-postobject")) ? <PostObjectComponent postobjectFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-user")) ? <UserComponent userFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-taxonomy")) ? <TaxonomyComponent taxonomyFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-link")) ? this.linkFunction(cloneFieldFields[cloneFields].data_params) :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-select")) ?  <SelectComponent selectFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-relationship")) ? this.relationalFunction(cloneFieldFields[cloneFields].data_params) :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-checkbox")) ? <CheckboxComponent checkboxFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-radiobutton")) ? <RadioButtonComponent radioButtonFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-truefalse")) ? <TrueFalseComponent trueFalseFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-buttongroup")) ? <ButtonGroupComponent buttonGroupFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-datepicker")) ? <DatePickerComponent dateFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-datetimepicker")) ? <DateTimePickerComponent dateTimeFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-time")) ? <TimePickerComponent timeFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-colorpicker")) ? <ColorPickerComponent colorFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-message")) ? <MessageComponent messageFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-file")) ? <FileComponent fileFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-oEmbed")) ? <OembedComponent oembedFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-wysiwyg")) ? <WysiwygComponent wysiwygFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-image")) ? <ImageComponent imageFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-gallery")) ? <GalleryComponent galleryFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-group")) ? <GroupComponent groupFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    (cloneFieldFields[cloneFields]["id"].includes("tools-engine-innerclone-googlemap")) ? <GoogleMapComponent googleMapFieldParams={JSON.stringify(cloneFieldFields[cloneFields].data_params)} /> :
                    ''
                )
            })
            )
        })
           
        )
        
    }
    linkFunction(cloneFields){
        return(
            <LinkComponent
                linkFieldName={cloneFields.field_name}
                linkFieldLabel={cloneFields.field_label}
                linkFieldValue={cloneFields.field_value}
                linkFieldInstructions={cloneFields.field_instructions}
                linkFieldOptions={cloneFields.field_options}
                linkFieldPageType={cloneFields.field_page_type}
            />
        )
    }

    relationalFunction(cloneFields){
        return(
            <RelationalComponent
                relationalFieldName={cloneFields.field_name}
                relationalFieldLabel={cloneFields.field_label}
                relationalPostValue={cloneFields.post_value}
                relationalTaxoValue={cloneFields.taxo_value}
                relationalFilterValue={cloneFields.filter_values}
                relationalFieldOptions={cloneFields.field_options}
                relationalFieldTaxos={cloneFields.field_taxos}
                relationalFieldFilters={cloneFields.field_filters}
                relationalFieldInstructions={cloneFields.field_instructions}
                relationalFieldMaximumPosts={cloneFields.field_maximum_posts}
                relationalFieldMinimumPosts={cloneFields.field_minimum_posts}
                relationalFieldPageType={cloneFields.field_page_type}
            />
        )
    }
    render() {
        return(
            (this.state.cloneFieldPageType === "post") ?
            (this.state.cloneFieldDisplay === "Seamless(replace this fields with selected fields)") ?
              <div>
                   {this.cloneFunction(this.state.cloneFieldFields)}   
                  </div>
             :
             
             <div className="tools-engine mb-3" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.cloneFieldLabel}{(this.state.cloneFieldFields.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.cloneFieldFields.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.cloneFieldFields.field_label} value is required</div> : ""}                
                {(this.state.cloneFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.cloneFieldInstructions}</p> : ""}
                   {/* <div style={{border: "1px solid blue", width: "200px", height: "80px"}}></div>       */}
                    <div className="border col-md-12">
                        {this.cloneFunction(this.state.cloneFieldFields)}   
                    </div>      
            </div> 
          :
          (this.state.cloneFieldPageType === "taxonomy") ?
          (this.state.cloneFieldDisplay === "Seamless(replace this fields with selected fields)") ?
              <div>
                   {this.cloneFunction(this.state.cloneFieldFields)}   
                  </div>
             :
          <div className="checkbox mb-3" id="taxonomy">
              <label style={{fontWeight: "bold"}} for="text">{this.props.cloneFieldLabel}{(this.state.cloneFieldFields.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.cloneFieldFields.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.cloneFieldFields.field_label} value is required</div> : ""}                
                {(this.state.cloneFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.cloneFieldInstructions}</p> : ""}
                   {/* <div style={{border: "1px solid blue", width: "200px", height: "80px"}}></div>       */}
                    <div className="border col-md-12">
                        {this.cloneFunction(this.state.cloneFieldFields)}   
                    </div>   
          </div>
        : 
        (this.state.cloneFieldPageType === "taxonomy-edit") ?
        (this.state.cloneFieldDisplay === "Seamless(replace this fields with selected fields)") ?
             <div>
                 {this.cloneFunction(this.state.cloneFieldFields)}   
            </div>
       :
       
       <div className="tools-engine mb-3" id="text">
          <label style={{fontWeight: "bold"}} for="text">{this.props.cloneFieldLabel}</label><br></br>                
          {(this.state.cloneFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.cloneFieldInstructions}</p> : ""}
             {/* <div style={{border: "1px solid blue", width: "200px", height: "80px"}}></div>       */}
              <div className="border col-md-12">
                  {this.cloneFunction(this.state.cloneFieldFields)}   
              </div>      
      </div> 
        :
        (this.state.cloneFieldPageType === "user") ?
        (this.state.cloneFieldDisplay === "Seamless(replace this fields with selected fields)") ?
             <div>
                 {this.cloneFunction(this.state.cloneFieldFields)}   
            </div>
       :
       
       <div className="tools-engine mb-3" id="text">
          <label style={{fontWeight: "bold"}} for="text">{this.props.cloneFieldLabel}</label><br></br>                
          {(this.state.cloneFieldInstructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.cloneFieldInstructions}</p></td> : ""}
             {/* <div style={{border: "1px solid blue", width: "200px", height: "80px"}}></div>       */}
              <div className="border col-md-12">
                  {this.cloneFunction(this.state.cloneFieldFields)}   
              </div>      
      </div> 
        :
        <div>

        </div>
        )
    }

}