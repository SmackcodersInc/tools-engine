import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import { toast } from 'react-toastify';
import axios from 'axios';

export default class CheckboxComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            selectedOptions: [],
            checkboxFieldData: JSON.parse(this.props.checkboxFieldParams),
            customvalue: '',
        } 
    }

    componentDidUpdate(prevProps){
        if (prevProps.checkboxFieldParams !== this.props.checkboxFieldParams) {
            this.setState({checkboxFieldData: JSON.parse(this.props.checkboxFieldParams)})
        }
    }

    checkSelectedOptions(field) {
        for(var i=0; i<this.state.checkboxFieldData.field_value.length; i++) {
            if(field === this.state.checkboxFieldData.field_value[i]) {
                return true;
            }
        }
        return false;
    }

    removeCheckedValue(field) {
        
        for(var i=0; i<this.state.checkboxFieldData.field_value.length; i++) {
            if(field === this.state.checkboxFieldData.field_value[i]) {
                this.state.checkboxFieldData.field_value.splice(i,1);
            }
        }
        this.setState({checkboxFieldData: this.state.checkboxFieldData});
        if(this.state.checkboxFieldData.field_params[0] == "Toggle all") {
            var length_param = this.state.checkboxFieldData.field_params.length;
            var length_fieldvalue = this.state.checkboxFieldData.field_value.length;
            if(length_param != length_fieldvalue){
            
            if(this.state.checkboxFieldData.field_value.includes("Toggle all")){
                this.state.checkboxFieldData.field_value.splice(this.state.checkboxFieldData.field_value.indexOf("Toggle all"),1);
            }
        }
        }
        this.setState({checkboxFieldData: this.state.checkboxFieldData});
        this.checkSelectedOptions(field);
       
    }

    DynamicOptions() {
        var returndata = 
        <div className="check_btn_text_box">
        <input type = "text" id = 'customcheckbox_options' name = 'customcheckbox_options'
        value = {this.state.customvalue}
        onChange={(event)=>{this.state.customvalue = event.target.value; this.setState({customvalue: this.state.customvalue}); }} 
        ></input>
        <button style={{backgroundColor: "#00a699",color: "white",marginLeft: "20px"}} type = 'button' name = "createOptions" 
        className="btn btn-dark"
        onClick = {(event) => this.createNewOptions(event)}>{'Add'}</button>
        </div>
    return returndata;
    }

    async createNewOptions () {
        if(this.state.customvalue != '') {
            if(!this.state.checkboxFieldData.field_params.includes(this.state.customvalue)) {
            var formData = new FormData();
            formData.set('action', 'UpdatePostContent');
            formData.set('new_option', this.state.customvalue);
            formData.set('name',this.state.checkboxFieldData.field_name);
            formData.set("securekey", window.smack_tools_engine_object.nonce);
            
            try {
                const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
                });
                if(response.data.message == "Added") {
                        this.state.checkboxFieldData.field_params.push(this.state.customvalue);
                        this.setState({checkboxFieldData:this.state.checkboxFieldData});
                        this.setState({customvalue:''});    
                    
                }
            }
            catch(e) {
                console.log("Exception",e)
            }
            }
            else {
                toast.info("Choice is already added.Enter new choice.")
            }
        }
    }


    render() {
        return(
            (this.state.checkboxFieldData.field_pagetype === "post") ?
            <div className="checkbox mb-3" id="checkbox">
               <label style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldData.field_label}{(this.state.checkboxFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.checkboxFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.checkboxFieldData.field_label} value is required</div> : ""}               
                {(this.state.checkboxFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldData.field_name}  value={(this.state.checkboxFieldData.field_value.length > 0) ? JSON.stringify(this.state.checkboxFieldData.field_value) : " "} ></input>

                <div className={`${(this.state.checkboxFieldData.field_layout) == "true" ? "d-flex RAM" : "checkbox-layout"}`}>
                    {this.state.checkboxFieldData.field_params.map(
                        (field, index) => {
                            return (
                                (field !== '') ?
                                <div className="post_check">
                                    <input
                                        type='checkbox'
                                        id='checkbox'
                                        style= {{marginLeft: (this.state.checkboxFieldData.field_layout) ? "10px": ""}}                                        
                                        name={this.state.checkboxFieldData.field_name}
                                        value={JSON.stringify(this.state.checkboxFieldData.field_value)} 
                                        checked = {this.checkSelectedOptions(field)}                  
                                        onChange={(event)=>{
                                            if(field == "Toggle all"){
                                                if(this.state.checkboxFieldData.field_value.length) {
                                                    this.state.checkboxFieldData.field_value.forEach(element => {
                                                        this.state.checkboxFieldData.field_value.pop(element);
                                                    });
                                                }
                                                if(event.target.checked) {
                                                    this.state.checkboxFieldData.field_params.forEach(element => {
                                                        if(!this.state.checkboxFieldData.field_value.includes(element))
                                                        this.state.checkboxFieldData.field_value.push(element)
                                                    });
                                                    this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                    if(!this.state.selectedOptions.includes(field))
                                                        this.state.selectedOptions.push(field); 
                                                    this.setState({selectedOptions: this.state.selectedOptions});
                                                }
                                                else {
                                                    this.state.checkboxFieldData.field_params.forEach(element => {
                                                        this.state.checkboxFieldData.field_value.pop(element)
                                                    }); 
                                                    this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                    this.state.selectedOptions.pop(field); 
                                                    this.setState({selectedOptions: this.state.selectedOptions});
                                                }
                                            }
                                            else {  
                                                if(!event.target.checked) {
                                                    this.removeCheckedValue(field);
                                                } else{
                                                    if(this.state.checkboxFieldData.field_value == " ") {
                                                        this.state.checkboxFieldData.field_value = [];
                                                        this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                    }
                                                    if(!this.state.checkboxFieldData.field_value.includes(field))
                                                        this.state.checkboxFieldData.field_value.push(field); 
                                                    this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                    if(!this.state.selectedOptions.includes(field))
                                                        this.state.selectedOptions.push(field); 
                                                    this.setState({selectedOptions: this.state.selectedOptions}); 
                                                    var length_param = this.state.checkboxFieldData.field_params.length - 1;
                                                    var length_fieldvalue = this.state.checkboxFieldData.field_value.length;
                                                    if(length_param == length_fieldvalue){
                                                        this.state.checkboxFieldData.field_value.push('Toggle all');
                                                        this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                    }
                                                }
                                            }
                                        }
                                        }
                                    />
                                    <label>{field}</label>
                                </div>
                                :
                                ''
                            );
                            
                        })
                    }
                    {this.state.checkboxFieldData.create_options ? this.DynamicOptions() : ''}
                </div>
            </div>
            :
            (this.state.checkboxFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldData.field_label}</th>                
                    {(this.state.checkboxFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.checkboxFieldData.field_instructions}</p></td> : ""}
                    <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldData.field_name}  value={(this.state.checkboxFieldData.field_value.length > 0) ? JSON.stringify(this.state.checkboxFieldData.field_value) : " "} ></input>
                    <td>
                        <div className={`${(this.state.checkboxFieldData.field_layout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                            {this.state.checkboxFieldData.field_params.map(
                                (field, index) => {
                                    return (
                                        (field !== '') ?
                                        <div className="post_check">
                                            <input
                                                type='checkbox'
                                                id='checkbox'
                                                style= {{marginLeft: (this.state.checkboxFieldData.field_layout) ? "10px": ""}}                                        
                                                name={this.state.checkboxFieldData.field_name}
                                                value={JSON.stringify(this.state.checkboxFieldData.field_value)} 
                                                checked = {this.checkSelectedOptions(field)}                  
                                                onChange={(event)=>{
                                                    if(field == "Toggle all"){
                                                        if(this.state.checkboxFieldData.field_value.length) {
                                                            this.state.checkboxFieldData.field_value.forEach(element => {
                                                                this.state.checkboxFieldData.field_value.pop(element);
                                                            });
                                                        }
                                                        if(event.target.checked) {
                                                            this.state.checkboxFieldData.field_params.forEach(element => {
                                                                if(!this.state.checkboxFieldData.field_value.includes(element))
                                                                this.state.checkboxFieldData.field_value.push(element)
                                                            });
                                                            this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                            if(!this.state.selectedOptions.includes(field))
                                                                this.state.selectedOptions.push(field); 
                                                            this.setState({selectedOptions: this.state.selectedOptions});
                                                        }
                                                        else {
                                                            this.state.checkboxFieldData.field_params.forEach(element => {
                                                                this.state.checkboxFieldData.field_value.pop(element)
                                                            }); 
                                                            this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                            this.state.selectedOptions.pop(field); 
                                                            this.setState({selectedOptions: this.state.selectedOptions});
                                                        }
                                                    }
                                                    else {  
                                                        if(!event.target.checked) {
                                                            this.removeCheckedValue(field);
                                                        } else{
                                                            if(this.state.checkboxFieldData.field_value == " ") {
                                                                this.state.checkboxFieldData.field_value = [];
                                                                this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                            }
                                                            if(!this.state.checkboxFieldData.field_value.includes(field))
                                                                this.state.checkboxFieldData.field_value.push(field); 
                                                            this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                            if(!this.state.selectedOptions.includes(field))
                                                                this.state.selectedOptions.push(field); 
                                                            this.setState({selectedOptions: this.state.selectedOptions}); 
                                                            var length_param = this.state.checkboxFieldData.field_params.length - 1;
                                                            var length_fieldvalue = this.state.checkboxFieldData.field_value.length;
                                                            if(length_param == length_fieldvalue){
                                                                this.state.checkboxFieldData.field_value.push('Toggle all');
                                                                this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                            }
                                                        }
                                                    }
                                                }}
                                            />
                                            <label>{field}</label>
                                        </div>
                                        : ''
                                    );
                                })
                            }
                            {this.state.checkboxFieldData.create_options ? this.DynamicOptions() : ''}
                        </div>
                    </td>
                </tr>
            </table>
            :
            (this.state.checkboxFieldData.field_pagetype === "taxonomy") ?
            <div className="checkbox mb-3" id="checkbox">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldData.field_label}</label>              
                {(this.state.checkboxFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldData.field_name}  value={(this.state.checkboxFieldData.field_value.length > 0) ? JSON.stringify(this.state.checkboxFieldData.field_value) : " "} ></input>

                <div className={`${(this.state.checkboxFieldData.field_layout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                    {this.state.checkboxFieldData.field_params.map(
                        (field, index) => {
                            return (
                                (field !== '') ?
                                <div>
                                    <input
                                        type='checkbox'
                                        id='checkbox'
                                        style= {{marginLeft: (this.state.checkboxFieldData.field_layout) ? "10px": ""}}                                        
                                        name={this.state.checkboxFieldData.field_name}
                                        value={JSON.stringify(this.state.checkboxFieldData.field_value)} 
                                        checked = {this.checkSelectedOptions(field)}                  
                                        onChange={(event)=>{
                                            if(field == "Toggle all"){
                                                if(this.state.checkboxFieldData.field_value.length) {
                                                    this.state.checkboxFieldData.field_value.forEach(element => {
                                                        this.state.checkboxFieldData.field_value.pop(element);
                                                    });
                                                }
                                                if(event.target.checked) {
                                                    this.state.checkboxFieldData.field_params.forEach(element => {
                                                        if(!this.state.checkboxFieldData.field_value.includes(element))
                                                        this.state.checkboxFieldData.field_value.push(element)
                                                    });
                                                    this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                    if(!this.state.selectedOptions.includes(field))
                                                        this.state.selectedOptions.push(field); 
                                                    this.setState({selectedOptions: this.state.selectedOptions});
                                                }
                                                else {
                                                    this.state.checkboxFieldData.field_params.forEach(element => {
                                                        this.state.checkboxFieldData.field_value.pop(element)
                                                    }); 
                                                    this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                    this.state.selectedOptions.pop(field); 
                                                    this.setState({selectedOptions: this.state.selectedOptions});
                                                }
                                            }
                                            else {  
                                                if(!event.target.checked) {
                                                    this.removeCheckedValue(field);
                                                } else{
                                                    if(this.state.checkboxFieldData.field_value == " ") {
                                                        this.state.checkboxFieldData.field_value = [];
                                                        this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                    }
                                                    if(!this.state.checkboxFieldData.field_value.includes(field))
                                                        this.state.checkboxFieldData.field_value.push(field); 
                                                    this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                    if(!this.state.selectedOptions.includes(field))
                                                        this.state.selectedOptions.push(field); 
                                                    this.setState({selectedOptions: this.state.selectedOptions}); 
                                                    var length_param = this.state.checkboxFieldData.field_params.length - 1;
                                                    var length_fieldvalue = this.state.checkboxFieldData.field_value.length;
                                                    if(length_param == length_fieldvalue){
                                                        this.state.checkboxFieldData.field_value.push('Toggle all');
                                                        this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                    }
                                                }
                                            }
                                        }}
                                    />
                                    <label>{field}</label>
                                </div>
                                : ''
                            );
                        })
                    }
                    {this.state.checkboxFieldData.create_options ? this.DynamicOptions() : ''}
                </div>
            </div>
            :
            (this.state.checkboxFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.checkboxFieldData.field_label}</th>                
                    {(this.state.checkboxFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.checkboxFieldData.field_instructions}</p> : ""}
                    <input type="hidden" id="checkbox-hidden" name={this.state.checkboxFieldData.field_name}  value={(this.state.checkboxFieldData.field_value.length > 0) ? JSON.stringify(this.state.checkboxFieldData.field_value) : " "} ></input>
                    <td>
                        <div className={`${(this.state.checkboxFieldData.field_layout) == "true" ? "d-flex" : "checkbox-layout"}`}>
                            {this.state.checkboxFieldData.field_params.map(
                                (field, index) => {
                                    return (
                                        (field !== '') ?
                                        <div>
                                            <input
                                                type='checkbox'
                                                id='checkbox'
                                                style= {{marginLeft: (this.state.checkboxFieldData.field_layout) ? "10px": ""}}                                        
                                                name={this.state.checkboxFieldData.field_name}
                                                value={JSON.stringify(this.state.checkboxFieldData.field_value)} 
                                                checked = {this.checkSelectedOptions(field)}                  
                                                onChange={(event)=>{
                                                    if(field == "Toggle all"){
                                                        if(this.state.checkboxFieldData.field_value.length) {
                                                            this.state.checkboxFieldData.field_value.forEach(element => {
                                                                this.state.checkboxFieldData.field_value.pop(element);
                                                            });
                                                        }
                                                        if(event.target.checked) {
                                                            this.state.checkboxFieldData.field_params.forEach(element => {
                                                                if(!this.state.checkboxFieldData.field_value.includes(element))
                                                                this.state.checkboxFieldData.field_value.push(element)
                                                            });
                                                            this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                            if(!this.state.selectedOptions.includes(field))
                                                                this.state.selectedOptions.push(field); 
                                                            this.setState({selectedOptions: this.state.selectedOptions});
                                                        }
                                                        else {
                                                            this.state.checkboxFieldData.field_params.forEach(element => {
                                                                this.state.checkboxFieldData.field_value.pop(element)
                                                            }); 
                                                            this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                            this.state.selectedOptions.pop(field); 
                                                            this.setState({selectedOptions: this.state.selectedOptions});
                                                        }
                                                    }
                                                    else {  
                                                        if(!event.target.checked) {
                                                            this.removeCheckedValue(field);
                                                        } else{
                                                            if(this.state.checkboxFieldData.field_value == " ") {
                                                                this.state.checkboxFieldData.field_value = [];
                                                                this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                            }
                                                            if(!this.state.checkboxFieldData.field_value.includes(field))
                                                                this.state.checkboxFieldData.field_value.push(field); 
                                                            this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                            if(!this.state.selectedOptions.includes(field))
                                                                this.state.selectedOptions.push(field); 
                                                            this.setState({selectedOptions: this.state.selectedOptions}); 
                                                            var length_param = this.state.checkboxFieldData.field_params.length - 1;
                                                            var length_fieldvalue = this.state.checkboxFieldData.field_value.length;
                                                            if(length_param == length_fieldvalue){
                                                                this.state.checkboxFieldData.field_value.push('Toggle all');
                                                                this.setState({checkboxFieldData: this.state.checkboxFieldData});
                                                            }
                                                        }
                                                    }
                                                }}
                                            />
                                            <label>{field}</label>
                                        </div>
                                        : ''
                                    );
                                })
                            }
                            {this.state.checkboxFieldData.create_options ? this.DynamicOptions() : ''}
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