import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';
import TextComponent from '../basicComponents/textComponent.js';
import TextAreaComponent from '../basicComponents/textareaComponent.js';
import EmailComponent from '../basicComponents/emailComponent.js';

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
            cloneFieldFields.map((cloneFields, indexcloneFields) => {
                return(
                    (cloneFields.id.includes("tools-engine-innerclone-textarea")) ? <TextAreaComponent textareaFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-textfield")) ? <TextComponent textFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-number")) ? <NumberComponent numberFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-range")) ? <RangeComponent rangeFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-email")) ? <EmailComponent emailFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-url")) ? <UrlComponent urlFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-password")) ? <PasswordComponent passwordFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-postobject")) ? <PostObjectComponent postobjectFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-user")) ? <UserComponent userFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-taxonomy")) ? <TaxonomyComponent taxonomyFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-link")) ? this.linkFunction(groupFields) :
                    (cloneFields.id.includes("tools-engine-innerclone-select")) ?  <SelectComponent selectFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-relational")) ? this.relationalFunction(groupFields) :
                    (cloneFields.id.includes("tools-engine-innerclone-checkbox")) ? <CheckboxComponent checkboxFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-radioButton")) ? <RadioButtonComponent radioButtonFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-trueFalse")) ? <TrueFalseComponent trueFalseFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-buttonGroup")) ? <ButtonGroupComponent buttonGroupFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-datepicker")) ? <DatePickerComponent dateFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-datetimepicker")) ? <DateTimePickerComponent dateTimeFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclonetime")) ? <TimePickerComponent timeFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-colorpicker")) ? <ColorPickerComponent colorFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    (cloneFields.id.includes("tools-engine-innerclone-message")) ? <MessageComponent messageFieldParams={JSON.stringify(cloneFields.data_params)} /> :
                    ''
                )
            })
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
                <label style={{fontWeight: "bold"}} for="text">{this.props.cloneFieldLabel}</label><br></br>                
                {(this.state.cloneFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.cloneFieldInstructions}</p> : ""}
                   {/* <div style={{border: "1px solid blue", width: "200px", height: "80px"}}></div>       */}
                    <div className="border col-md-12">
                        {this.cloneFunction(this.state.cloneFieldFields)}   
                    </div>      
            </div> 
          
        : 
        (this.state.cloneFieldPageType === "taxonomy-edit") ?
        <div>

            </div>
        :
        (this.state.cloneFieldPageType === "user") ?
        <div>
            </div>
        :
        <div>

        </div>
        )
    }

}