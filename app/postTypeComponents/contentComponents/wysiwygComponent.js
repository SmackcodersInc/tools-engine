import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class WysiwygComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props); 
        this.state = { 
            siwygData: '<b>chand</b>',     
        }    
    }

    componentDidMount() {
       // this.siwygFunction();
    }

    async siwygFunction() {
       
        var formData = new FormData();
        formData.set('action', 'test_function');
     
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });

            if(response.status === 200) {
                console.log('data', response.data);
                this.setState({siwygData: response.data.data})
                
                // <div>{response.data.data}</div>
               // this.setState({siwygData: response.data});
              
            }
        }
        catch(e) {
            console.log("Exception",e)
        }
    }

    // returnHtml(){
    //     return <p dangerouslySetInnerHTML={{__html: this.state.messageFieldData.field_value}}></p>;
    // }


    // returnHtml1(data){
    //     console.log('data 2', data);
    //     return <p dangerouslySetInnerHTML={{__html: data}}></p>;
    // }


    render() {
        {console.log("Inside wysiwyg Field")}
        return(
            <div className="tools-engine" id="wysiwyg">
               <p dangerouslySetInnerHTML={{__html: this.state.siwygData}}/>
            </div>  
        )
    }
}