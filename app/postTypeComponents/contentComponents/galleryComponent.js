import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class GalleryComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            galleryFieldData: JSON.parse(this.props.galleryFieldParams),
            galleryFrame: '',
            wpMediaOptions: '',
            height: '',
        }
        this.imageElement = "";
        this.imageDiv = "";
        this.imageSpan = "";
        this.state.galleryFieldData.field_upload_id = this.state.galleryFieldData.field_name;
    }

    static getDerivedStateFromProps(props,state){
        var length = (state.galleryFieldData.field_value).length;
        var heightVal = state.galleryFieldData.field_height;
        var pagetype = state.galleryFieldData.field_pagetype;
        if (state.galleryFieldData.field_height === "150px" && length >= 7 && pagetype === "post"){
            heightVal = String((parseInt(state.galleryFieldData.field_height) * (length * 0.426))) + "px";
        }
        else if(state.galleryFieldData.field_height === "150px" && length >= 4 && pagetype === "user"){
            heightVal = String((parseInt(state.galleryFieldData.field_height) * (length * 0.550))) + "px";

        }
        else if(state.galleryFieldData.field_height === "150px" && length >= 3 && pagetype === "taxonomy"){
            heightVal = String((parseInt(state.galleryFieldData.field_height) * (length * 0.700))) + "px";

        }
        else if(state.galleryFieldData.field_height === "150px" && length >= 2 && pagetype === "taxonomy-edit"){
            heightVal = String((parseInt(state.galleryFieldData.field_height) * (length * 1.100))) + "px";

        }
        else if (state.galleryFieldData.field_height === "300px" && length >= 4){
            heightVal = String((parseInt(state.galleryFieldData.field_height) * (length * 0.666))) + "px";
        }
        else if (state.galleryFieldData.field_height === "1024px" && length >= 1){
            heightVal = String((parseInt(state.galleryFieldData.field_height) * (length * 1.05))) + "px";
        }
        else if (state.galleryFieldData.field_height === "none" && length >= 1){
            heightVal = (1600 * (length * 0.54)) + "px";
        }
        else if (state.galleryFieldData.field_height === "9999px" && length >= 1){
            heightVal = String((parseInt(state.galleryFieldData.field_height) * (length * 1.05))) + "px";
        }
        else{
            if (length === 0){
                if(state.galleryFieldData.field_pagetype === 'user'){
                    heightVal = "400px";
                }
                else{
                    heightVal = "300px";
                }
            }
            else{
                heightVal = String((parseInt(state.galleryFieldData.field_height) * 2)) + "px";
            }
        }
        return {
            height : heightVal
        };
    }

    componentDidMount() {
        {(this.state.galleryFieldData.field_value.length > 0) ? 
            this.displayGalleryImages() 
            : ""             
        }
    }

    displayGalleryImages() {
        for(var i = 0; i< this.state.galleryFieldData.field_value.length; i++) {
            this.imageElement = document.createElement("img");
            this.imageElement.setAttribute("src", this.state.galleryFieldData.image_source[i]);
            this.imageElement.setAttribute('id','img'+ parseInt(this.state.galleryFieldData.field_value[i]));
            this.imageElement.setAttribute('class','smackImg');
            this.imageElement.style.paddingLeft = "10px";
            this.imageElement.style.paddingBottom = "10px";
            this.imageElement.style.height = this.state.galleryFieldData.field_height;
            this.imageElement.style.width = this.state.galleryFieldData.field_width;
            this.imageDiv = document.createElement("div");
            this.imageDiv.setAttribute('class','show-gallery');
            this.imageDiv.setAttribute('id', 'gallery'+ parseInt(this.state.galleryFieldData.field_value[i]));
            this.imageDiv.append(this.imageElement);
            this.imageSpan = document.createElement("span");
            this.imageSpan.setAttribute('class','delete');
            this.imageSpan.setAttribute('id',parseInt(this.state.galleryFieldData.field_value[i]));
            this.imageSpan.innerHTML = "×";
            this.imageDiv.append(this.imageSpan);
            document.getElementById(this.state.galleryFieldData.field_upload_id).append(this.imageDiv);
            this.imageSpan.addEventListener('click', e => {
                var imageTagId = 'img'+parseInt(e.target.id);
                var galleryDivId = 'gallery'+parseInt(e.target.id);
                var gallery_x = document.getElementById(galleryDivId);
                var image_x = document.getElementById(imageTagId);
                var image_span = document.getElementById(parseInt(e.target.id));
                for(var j=0; j<this.state.galleryFieldData.field_value.length; j++) { 
                    if(this.state.galleryFieldData.field_value[j] == parseInt(e.target.id)) {
                        this.state.galleryFieldData.field_value.splice(j,1);
                        this.setState({galleryFieldData: this.state.galleryFieldData});
                    }
                }
                gallery_x.removeChild(image_x);
                gallery_x.removeChild(image_span);
                gallery_x.parentNode.removeChild(gallery_x);
            })
            
        }       
    }


galleryRunUploader(event, test) {
    var attachmentIds = test.state.galleryFieldData.field_value !== undefined ? test.state.galleryFieldData.field_value : [];
    var attachmentUrl = test.state.galleryFieldData.field_value !== undefined ? test.state.galleryFieldData.field_value : [];
    var postNotInArray = (test.state.galleryFieldData.field_value.length > 0) ? test.state.galleryFieldData.field_value : [];
    var imageTypes = test.state.galleryFieldData.file_types.split(',');

    event.preventDefault();

    // If the media frame already exists, reopen it.
    if (test.state.galleryFrame) {
        test.state.galleryFrame.dispose();
        test.state.wpMediaOptions = {
            title: 'Add to Gallery',
            button: {
                text: 'Select',
            },
            multiple: true,
            frame: 'post',
            library: {
                type: imageTypes.map((imageType) => imageType),
                post__not_in: test.state.galleryFieldData.field_value.map((id) => id),
            },
            uploader: {
                type: imageTypes.map((imageType) => imageType),
            }
        };
        test.setState({ wpMediaOptions: test.state.wpMediaOptions, galleryFrame: test.state.galleryFrame });
        test.state.galleryFrame = wp.media(test.state.wpMediaOptions);
        test.state.galleryFrame.open();
        return;
    }

    this.state.wpMediaOptions = {
        title: 'Add to Gallery',
        button: {
            text: 'Select',
        },
        multiple: true,
        library: {
            type: imageTypes.map((imageType) => imageType),
            exclude: test.state.galleryFieldData.field_value.map((id) => id),
        },
        uploader: {
            type: imageTypes.map((imageType) => imageType),
        }
    };

    test.setState({ wpMediaOptions: test.state.wpMediaOptions, galleryFrame: test.state.galleryFrame });
    test.state.galleryFrame = wp.media(test.state.wpMediaOptions);

    var galleryFrame = test.state.galleryFrame;
    test.state.galleryFrame.on('select', function () {
        var attachments = galleryFrame.state().get('selection').map(function (attachment) {
            const data = attachment.toJSON();
            const fileType = data.mime.split('/')[1];
            const isFilterActive = imageTypes.some(type => type.trim() !== '');
            if (isFilterActive && !imageTypes.includes(`image/${fileType}`)) {
                alert(`"${fileType}" files are not allowed. Allowed types: ${imageTypes.join(', ')}`);
                return null;
            }
            return attachment;
        }).filter(item => item !== null);

        for (var i = 0; i < attachments.length; i++) {
            var data = attachments[i].toJSON();
            var galleryHeight = test.state.galleryFieldData.field_height;
            var galleryWidth = test.state.galleryFieldData.field_width;

            var imageElement = document.createElement("img");
            imageElement.setAttribute("src", data.url);
            imageElement.setAttribute("id", 'img' + data.id);
            imageElement.setAttribute("class", "smackImg");
            imageElement.style.paddingLeft = "10px";
            imageElement.style.paddingBottom = "10px";
            imageElement.style.height = galleryHeight;
            imageElement.style.width = galleryWidth;

            var imageDiv = document.createElement("div");
            imageDiv.setAttribute("class", "show-gallery");
            imageDiv.setAttribute("id", "gallery" + data.id);
            imageDiv.append(imageElement);

            var imageSpan = document.createElement("span");
            imageSpan.setAttribute("class", "delete");
            imageSpan.setAttribute("id", data.id);
            imageSpan.innerHTML = "×";
            imageDiv.append(imageSpan);

            document.getElementById(test.state.galleryFieldData.field_upload_id).append(imageDiv);

            imageSpan.addEventListener('click', e => {
                var imageId = parseInt(e.target.id);
                var galleryDivId = 'gallery' + imageId;
                var gallery_x = document.getElementById(galleryDivId);
                var imageTagId = 'img' + imageId;

                var index = test.state.galleryFieldData.field_value.indexOf(imageId);
                if (index > -1) {
                    test.state.galleryFieldData.field_value.splice(index, 1);
                    test.setState({ galleryFieldData: test.state.galleryFieldData });
                }

                gallery_x.remove();

                test.state.wpMediaOptions = {
                    title: 'Add to Gallery',
                    button: {
                        text: 'Select',
                    },
                    multiple: true,
                    library: {
                        type: imageTypes,
                        post__not_in: test.state.galleryFieldData.field_value,
                    }
                };
                test.setState({ wpMediaOptions: test.state.wpMediaOptions });
            });

            attachmentIds.push(data.id);
        }

        test.setState({ galleryFieldData: test.state.galleryFieldData });
    });

    test.state.galleryFrame.open();
}


    handleSpanDelete = e => {
        this.deleteSpan();
    }

    render() {
        return(
            (this.state.galleryFieldData.field_pagetype ==="post") ?
                <div className="tools-engine mb-3" id="image">
                   <label style={{fontWeight: "bold"}} for="image">{this.state.galleryFieldData.field_label}{(this.state.galleryFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.galleryFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.galleryFieldData.field_label} value is required</div> : ""}               
                    {(this.state.galleryFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.galleryFieldData.field_instructions}</p> : ""}

                    <input type="hidden" id={this.state.galleryFieldData.field_hidden_id} name={this.state.galleryFieldData.field_name}  value={this.state.galleryFieldData.field_value} ></input> 
                    
                    <div class="galleryAppend" id={this.state.galleryFieldData.field_upload_id} style={{height: this.state.height, border: "#EEEEEE solid 1px"}}>
                        
                    </div> 
                    
                    <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => { this.galleryRunUploader(event, this); }}>Add to Gallery</button>               
                
                </div>
            :
            (this.state.galleryFieldData.field_pagetype ==="taxonomy") ?
                <div className="tools-engine mb-3" id="image">
                    <label style={{fontWeight: "bold"}} for="image">{this.state.galleryFieldData.field_label}</label>
                    {(this.state.galleryFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.galleryFieldData.field_label} value is required</div> : ""}               
                    {(this.state.galleryFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.galleryFieldData.field_instructions}</p> : ""}

                    <input type="hidden" id={this.state.galleryFieldData.field_hidden_id} name={this.state.galleryFieldData.field_name}  value={this.state.galleryFieldData.field_value} ></input> 
                    
                    <div class="galleryAppend" id={this.state.galleryFieldData.field_upload_id} style={{height: this.state.height, border: "#A3A3A3 solid 1px"}}>
                        
                    </div> 
                    
                    <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => { this.galleryRunUploader(event, this); }}>Add to Gallery</button>               
                    
                    
                </div>
            :
            (this.state.galleryFieldData.field_pagetype ==="user" || this.state.galleryFieldData.field_pagetype ==="taxonomy-edit") ?
                <table className="form-table">
                    <tr>
                        <th style={{fontWeight: "bold"}} for="image">{this.state.galleryFieldData.field_label}</th><br></br>   
                        {(this.state.galleryFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.galleryFieldData.field_label} value is required</div> : ""}                            
                        {(this.state.galleryFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.galleryFieldData.field_instructions}</p></td> : ""}
                        <td>
                        <input type="hidden" id={this.state.galleryFieldData.field_hidden_id} name={this.state.galleryFieldData.field_name}  value={this.state.galleryFieldData.field_value} ></input> 
                    
                    <div class="galleryAppend" id={this.state.galleryFieldData.field_upload_id} style={{height: this.state.height, border: "#A3A3A3 solid 1px"}}>
                        
                    </div> 
                    
                    <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => { this.galleryRunUploader(event, this); }}>Add to Gallery</button>               
                    
                        </td>
                    </tr>            
                </table>   
            :
            <div>

            </div>            
        )
    }
}