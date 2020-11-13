import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class ImageComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            imageFieldLabel: this.props.imageFieldLabel,
            imageFieldName: this.props.imageFieldName,
            imageFieldValue: this.props.imageFieldValue, 
            imageFieldUrl: "",        
        }  
        this.showMedia = this.showMedia.bind(this); 
    }

    async showMedia() {
        console.log("comes inside");
        
        var formData = new FormData();
        formData.set('action', 'smack_display_media');
       
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
    
            }
        }
        catch (e) {
            console.log(e)
        }            
    }

    render() {
        {console.log("Inside image Field")}
    
        return(
            <div className="wp-ultimate-custom-fields" id="image">
                <label style={{fontWeight: "bold"}} for="image">{this.state.imageFieldLabel}</label><br></br>                
              
                <input type="hidden" id="image-hidden" name={this.state.imageFieldName}  value={this.state.imageFieldValue} ></input> 
                <img type="image" id="image" name={this.state.imageFieldName} src={this.state.imageFieldUrl}/>
                <button className="image-button" type="button" onClick={this.showMedia}>Add Image</button>               
                <div className="form-control">
                   
                </div>
            </div>
        )
    }
}