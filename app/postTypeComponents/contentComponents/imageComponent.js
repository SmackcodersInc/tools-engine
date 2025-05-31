import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class ImageComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            imageFieldData: JSON.parse(this.props.imageFieldParams),
        }  
    }

    runUploader(event, test) {

        var imageTypes = test.state.imageFieldData.file_types.split(',');

        let frame
        event.preventDefault()

        // If the media frame already exists, reopen it.
        if (frame) {
            frame.open()
            return
        }

wp.media.view.MediaFrame.CustomMediaFrame = wp.media.view.MediaFrame.Post.extend({
    createStates: function () {
        this.states.add([
            new wp.media.controller.Library({
                id: 'insert',
                title: 'Insert Media',
                priority: 20,
                toolbar: 'main-insert',
                filterable: 'all',
                multiple: false,
                allowLocalEdits: true,
                displaySettings: true,
                displayUserSettings: true,
            }),
        ]);

        this.states.forEach(function (state) {
            var library = state.get('library');
            if (library) {
                if (test.state.imageFieldData.field_library === 'UploadToPost') {
                    library.props.set('uploadedTo', wp.media.view.settings.post.id);
                    library.props.set('orderby', 'menuOrder');
                    library.props.set('order', 'ASC');
                } else {
                    library.props.set('orderby', 'menuOrder');
                    library.props.set('order', 'ASC');
                    library.props.set('type', imageTypes);
                }
            }
        });
    },
});

 frame = new wp.media.view.MediaFrame.CustomMediaFrame({
});


    frame.on('insert', function () {
        var attachment = frame.state().get('selection').toJSON();

        // Get allowed file types and trim whitespace
        const fileTypesRaw = test.state.imageFieldData.file_types || '';
        const allowedTypes = fileTypesRaw
            .split(',')
            .map(type => type.trim())
            .filter(type => type !== '');

        // If file types are specified and selected mime is not in the list, block it
        if (allowedTypes.length > 0 && !allowedTypes.includes(attachment[0].mime)) {
            alert('Only these file types are allowed: ' + allowedTypes.join(', '));
            return;
        }

        test.state.imageFieldData.field_url = attachment[0].url;
        test.state.imageFieldData.field_id = attachment[0].id;
        test.setState({ imageFieldData: test.state.imageFieldData });
    });


        // Finally, open the modal on click
        frame.open()
    }

    render() {

        return(
            (this.state.imageFieldData.field_pagetype ==="post") ?
                <div className="tools-engine mb-3" id="image">
                    <label style={{fontWeight: "bold"}} for="image">{this.state.imageFieldData.field_label}{(this.state.imageFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.imageFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.imageFieldData.field_label} value is required</div> : ""}        
                    {(this.state.imageFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.imageFieldData.field_instructions}</p> : ""}

                    <input type="hidden" id="image-hidden" name={this.state.imageFieldData.field_name}  value={this.state.imageFieldData.field_id} ></input> 
                    {this.state.imageFieldData.field_url === "" ?
                        <img type="image" src={this.state.imageFieldData.field_url}/>
                    :
                        <img type="image" style={{width: this.state.imageFieldData.field_width}, {height: this.state.imageFieldData.field_height}} src={this.state.imageFieldData.field_url}/>
                    }

                    {this.state.imageFieldData.field_url === "" ?
                        <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.runUploader(event, this)}>Add Image</button>               
                    :
                        <button className="image-close-button" type="button"
                            onClick={(event)=>{
                                this.state.imageFieldData.field_url = "";
                                this.state.imageFieldData.field_id = "";
                                this.setState({imageFieldData: this.state.imageFieldData});
                            }} 
                        >Clear Image</button>               
                    }
                
                </div>
            :
            (this.state.imageFieldData.field_pagetype ==="taxonomy") ?
                <div className="tools-engine mb-3" id="image">
                    <label style={{fontWeight: "bold"}} for="image">{this.state.imageFieldData.field_label}</label>
                    {(this.state.imageFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.imageFieldData.field_instructions}</p> : ""}
                    
                    <input type="hidden" id="image-hidden" name={this.state.imageFieldData.field_name}  value={this.state.imageFieldData.field_id} ></input> 
                    {this.state.imageFieldData.field_url === "" ?
                        <img type="image" src={this.state.imageFieldData.field_url}/>
                    :
                        <img type="image" style={{width: this.state.imageFieldData.field_width}, {height: this.state.imageFieldData.field_height}} src={this.state.imageFieldData.field_url}/>
                    }

                    {this.state.imageFieldData.field_url === "" ?
                        <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.runUploader(event, this)}>Add Image</button>               
                    :
                        <button className="image-close-button" type="button"
                            onClick={(event)=>{
                                this.state.imageFieldData.field_url = "";
                                this.state.imageFieldData.field_id = "";
                                this.setState({imageFieldData: this.state.imageFieldData});
                            }} 
                        >Clear Image</button>               
                    }
                </div>
            :
            (this.state.imageFieldData.field_pagetype ==="user" || this.state.imageFieldData.field_pagetype ==="taxonomy-edit") ?
                <table className="form-table">
                    <tr>
                        <th style={{fontWeight: "bold"}} for="image">{this.state.imageFieldData.field_label}</th><br></br>                
                        {(this.state.imageFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.imageFieldData.field_instructions}</p></td> : ""}
                        <td>
                            <input type="hidden" id="image-hidden" name={this.state.imageFieldData.field_name}  value={this.state.imageFieldData.field_id} ></input> 
                
                            {this.state.imageFieldData.field_url === "" ?
                                <img type="image" src={this.state.imageFieldData.field_url}/>
                            :
                                <img type="image" style={{width: this.state.imageFieldData.field_width}, {height: this.state.imageFieldData.field_height}} src={this.state.imageFieldData.field_url}/>
                            }

                            {this.state.imageFieldData.field_url === "" ?
                                <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.runUploader(event, this)}>Add Image</button>               
                            :
                                <button className="image-close-button" type="button"
                                    onClick={(event)=>{
                                        this.state.imageFieldData.field_url = "";
                                        this.state.imageFieldData.field_id = "";
                                        this.setState({imageFieldData: this.state.imageFieldData});
                                    }} 
                                >Clear Image</button>               
                            }
                        </td>
                    </tr>            
                </table>   
            :
            <div>

            </div>            
        )
    }
}