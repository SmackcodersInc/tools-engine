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
                console.log("Event", e.target.id);
                var imageTagId = 'img'+parseInt(e.target.id);
                var galleryDivId = 'gallery'+parseInt(e.target.id);
                var gallery_x = document.getElementById(galleryDivId);
                var image_x = document.getElementById(imageTagId);
                var image_span = document.getElementById(parseInt(e.target.id));
                for(var j=0; j<this.state.galleryFieldData.field_value.length; j++) { 
                    console.log("Gallery Field", this.state.galleryFieldData.field_value[j], j);
                    console.log("Image Span Id", parseInt(e.target.id));                   
                    if(this.state.galleryFieldData.field_value[j] == parseInt(e.target.id)) {
                        console.log("Gallery Field Check", this.state.galleryFieldData.field_value[j], parseInt(e.target.id))
                        this.state.galleryFieldData.field_value.splice(j,1);
                        this.setState({galleryFieldData: this.state.galleryFieldData});
                        console.log("Text Gallery Field Data", this.state.galleryFieldData.field_value);
                        console.log("WP Media", wp.media);
                    }
                }
                console.log("Gallery Image Span Div", gallery_x, image_x, image_span);                  
                gallery_x.removeChild(image_x);
                gallery_x.removeChild(image_span);
                gallery_x.parentNode.removeChild(gallery_x);
                // console.log("Gallery Frame", galleryFrame);                   
            })
            
            // console.log("Image Span", imageSpan);
            // console.log("Image Div", imageDiv); 
        }       
    }


    galleryRunUploader(event, test) {
        
        // console.log('Gallery Field Data', test.state.galleryFieldData);
        console.log('value', test.state.galleryFieldData.field_value);
        console.log('allowed file types', test.state.galleryFieldData.file_types);
        var attachmentIds = test.state.galleryFieldData.field_value !== undefined ? test.state.galleryFieldData.field_value : [];
        var attachmentUrl = test.state.galleryFieldData.field_value !== undefined ? test.state.galleryFieldData.field_value : [];
        var postNotInArray = (test.state.galleryFieldData.field_value.length > 0) ? test.state.galleryFieldData.field_value : [];
        // var imageType = ["image/jpg", "image/png"];
        var imageTypes = test.state.galleryFieldData.file_types.split(',');
        console.log("Image Type", imageTypes);
        console.log("Post Not In Array", postNotInArray);
        event.preventDefault()

        // If the media frame already exists, reopen it.
        if (test.state.galleryFrame) {
            console.log("Gallery Opening");
            test.state.galleryFrame.dispose()
            test.state.wpMediaOptions =
            {
                title: 'Add to Gallery',
                button: {
                    text: 'Select',
                },
                multiple: true, // Set to true to allow multiple files to be selected 
                frame: 'post',
                library: {
                    // type: test.state.galleryFieldData.file_types,
                    // type: 'image/png',
                    type: imageTypes.map((imageType) => { return imageType}),
                    post__not_in: test.state.galleryFieldData.field_value.map((excludeIds) => { return excludeIds }),
                    // post__not_in: (test.state.galleryFieldData.field_value.length > 0) ? test.state.galleryFieldData.field_value : []
                },
                uploader: {
                    // type: 'image/png'
                    type: imageTypes.map((imageType) => { return imageType}),
                }
            }
            test.setState({wpMediaOptions: test.state.wpMediaOptions, galleryFrame: test.state.galleryFrame})
            test.state.galleryFrame = wp.media(test.state.wpMediaOptions);
            test.state.galleryFrame.open()
            return
        }
        
        console.log("Data", test.state.galleryFieldData.field_value);
        // Create a new media frame
        // galleryFrame = wp.media.frames.file_frame = wp.media({
        // test.state.galleryFrame.close()
        this.state.wpMediaOptions =
            {
                title: 'Add to Gallery',
                button: {
                    text: 'Select',
                },
                multiple: true, // Set to true to allow multiple files to be selected 
                library: {
                    // type: test.state.galleryFieldData.file_types,
                    // type: 'image/png',
                    type: imageTypes.map((imageType) => { return imageType}),
                    exclude: test.state.galleryFieldData.field_value.map((excludeIds) => { return excludeIds }),
                    // post__not_in: (test.state.galleryFieldData.field_value.length > 0) ? test.state.galleryFieldData.field_value : []
                },
                uploader: {
                    // type: 'image/png'
                    type: imageTypes.map((imageType) => { return imageType}),
                }
            }
        console.log("WP Media Options", test.state.wpMediaOptions);
        test.setState({wpMediaOptions: test.state.wpMediaOptions, galleryFrame: test.state.galleryFrame});
        test.state.galleryFrame = wp.media(test.state.wpMediaOptions);
        var galleryFrame = test.state.galleryFrame;
        // console.log("WP Frame", wp.media.frames.items);
        test.state.galleryFrame.on('select', function() {
            // console.log('custom uploader', frame.state().get('selection').toJSON());
            //attachment = frame.state().get('selection').first().toJSON();
            console.log("Gallery Frame Start", test.state.galleryFrame);
            var attachments = galleryFrame.state().get('selection').map( 
                function( attachment ) {	
                    attachment.toJSON();
                    test.setState({galleryFieldData: test.state.galleryFieldData});
                    return attachment;
                }
            );
               
            
            console.log('attachments', attachments);
            console.log("Data Inside Gallery Frame", test.state.galleryFieldData.field_value);
            // if(test.state.galleryFieldData.field_value.length > 0){
            //     var arr = document.querySelectorAll('li');
            //     arr.forEach((a) => {
            //         for(i=0;i<test.state.galleryFieldData.field_value.length;i++){
            //             if(a.getAttribute('data-id') == parseInt(test.state.galleryFieldData.field_value[i])){
            //                 console.log("list element", a);
            //                 a.style.display = "none";
            //             }
            //         }
            //     })
            // }
            
            for (var i=0; i<attachments.length; i++) {
                console.log("Index", i);
				
                var galleryHeight = test.state.galleryFieldData.field_height;
                var galleryWidth = test.state.galleryFieldData.field_width;
                
                this.imageElement = document.createElement("img");
                // console.log('elem', elem);
                this.imageElement.setAttribute("src", attachments[i].attributes.url);
                this.imageElement.setAttribute('id','img'+ attachments[i].attributes.id);
                this.imageElement.setAttribute('class','smackImg');
                this.imageElement.style.paddingLeft = "10px";
                this.imageElement.style.paddingBottom = "10px";
                this.imageElement.style.height = galleryHeight;
                this.imageElement.style.width = galleryWidth;

                this.imageDiv = document.createElement("div");
                this.imageDiv.setAttribute('class','show-gallery');
                this.imageDiv.setAttribute('id', 'gallery'+ attachments[i].attributes.id);
                this.imageDiv.append(this.imageElement);
                
               
                // document.getElementById(test.state.galleryFieldData.field_upload_id).append(this.imageDiv);

                
                this.imageSpan = document.createElement("span");
                this.imageSpan.setAttribute('class','delete');
                this.imageSpan.setAttribute('id', attachments[i].attributes.id);
                this.imageSpan.innerHTML = "×";
                this.imageDiv.append(this.imageSpan);
                document.getElementById(test.state.galleryFieldData.field_upload_id).append(this.imageDiv);
                console.log("Image Div This", this.imageElement);
                console.log("Gallery Div This", this.imageDiv);
                console.log("Span Div This", this.imageSpan);
                this.imageSpan.addEventListener('click', e => {
                    console.log("Event", e.target.id);
                    var imageTagId = 'img'+parseInt(e.target.id);
                    var galleryDivId = 'gallery'+parseInt(e.target.id);
                    var gallery_x = document.getElementById(galleryDivId);
                    var image_x = document.getElementById(imageTagId);
                    var image_span = document.getElementById(parseInt(e.target.id));
                    for(var j=0; j<test.state.galleryFieldData.field_value.length; j++) { 
                        console.log("Gallery Field", test.state.galleryFieldData.field_value[j], j);
                        console.log("Image Span Id", parseInt(e.target.id));                   
                        if(test.state.galleryFieldData.field_value[j] == parseInt(e.target.id)) {
                            console.log("Gallery Field Check", test.state.galleryFieldData.field_value[j], parseInt(e.target.id))
                            test.state.galleryFieldData.field_value.splice(j,1);
                            test.setState({galleryFieldData: test.state.galleryFieldData});
                            console.log("Text Gallery Field Data", test.state.galleryFieldData.field_value);
                            console.log("WP Media", wp.media);
                        }
                    }
                    console.log("Gallery Image Span Div", gallery_x, image_x, image_span);                  
                    gallery_x.removeChild(image_x);
                    gallery_x.removeChild(image_span);
                    gallery_x.parentNode.removeChild(gallery_x);
                    test.state.wpMediaOptions = {
                            title: 'Add to Gallery',
                            button: {
                                text: 'Select',
                            },
                            multiple: true, // Set to true to allow multiple files to be selected 
                            library: {
                                // type: test.state.galleryFieldData.file_types,
                                type: imageType,
                                post__not_in: test.state.galleryFieldData.field_value,
                                // post__not_in: (test.state.galleryFieldData.field_value.length > 0) ? test.state.galleryFieldData.field_value : []
                            },
                        }
                    test.setState({wpMediaOptions: test.state.wpMediaOptions});
                    // console.log("Gallery Frame", galleryFrame);                   
                })
                
                
                // this.imageSpan.setAttribute('onclick',this.doSomething()); // for FF
                

                
                //   this.imageSpan.addEventListener('click',this.deleteSelectedImage())
                // this.imageSpan.onclick = function() {doSomething(
                //     console.log('chandini')
                // );}; // for IE

               // this.imageSpan.setAttribute('onclick', "deleteFunction()");
               // var deleteElement = document.getElementsByClassName('delete'); // grab a reference to your element
                //this.imageSpan.addEventListener('click', this.deleteFunction()); // associate the function above with the click event

                

                attachmentIds.push(attachments[i].attributes.id);

                // console.log('attachmentIds before',attachmentIds );
            }


                      
                
               
                // var attachments = galleryFrame.state().get('selection').map( 
                //     function( attachment ) {	
                //         attachment.toJSON();
                //         if(attachment.attributes.id === this.imageSpan.id) {
                //             attachmentUrl.splice(0, attachment.attributes.id);
                //         }
                //         return attachment;
                //     }
                // );
                
                
           
            // test.state.galleryFieldData.field_values = attachmentIds;
            test.setState({galleryFieldData: test.state.galleryFieldData});


            // var deleteElements = document.getElementsByClassName("delete");
            // for(var j = 0; j < deleteElements.length; j++ ){
                
            //     document.getElementById(deleteElements[j].id).onclick = function(){
            //         console.log('deleteElements',deleteElements[j].id);

            //         attachmentIds.map(
            //             (value, index) => {
            //                 if(value == deleteElements[j].id) {
            //                     attachmentIds.splice(index, 1); 
            //                 }
            //             }
            //         )
            //     }
            // }
            // console.log('attachmentIds after', attachmentIds);


            // document.getElementsByClassName("delete")[i].onclick = function(deleteElements){
                
            //     attachmentIds.map(
            //         (value, index) => {
            //             if(value == deleteElements.srcElement.id) {
            //                 attachmentIds.splice(index, 1); 
            //             }
            //         }
            //     )

            //     attachmentUrl.map(
            //         (value, index) => {
            //             if(value == deleteElements.srcElement.id) {
            //                 attachmentUrl.splice(index, 1); 
            //             }
            //         }
            //     )


            //     console.log('attachmentIds after',attachmentIds );
            
            //     var arr = document.querySelectorAll('li');
            //     arr.forEach((a) => {
            //         if(a.getAttribute('data-id') == deleteElements.srcElement.id){
            //             a.style.display = "block";
            //         }
            //     })
    
            //     // $('#'+galleryHiddenId+' ').val(attachmentIds);
            //     document.getElementById('img'+deleteElements.srcElement.id).style.display = "none";
            // }
            




            




            // var deleteElement = document.getElementsByClassName('delete');
            // deleteElement.addEventListener("click", displayDate());

            // function deleteFunction() {
            //     console.log('chandini');

            // }


            // document.getElementsByClassName("delete").click(function() {
            //     console.log('chandini');
            // });

           // document.getElementById(test.state.galleryFieldData.field_hidden_id).val(attachmentIds);
            // var attachment = galleryFrame.state().get('selection').toJSON();
            // test.state.galleryFieldData.field_url = attachment[0].url;
            // test.state.galleryFieldData.field_id = attachment[0].id;
            // test.setState({galleryFieldData: test.state.galleryFieldData});
        });

               // Finally, open the modal on click
                test.state.galleryFrame.open()
    }

    
    handleSpanDelete = e => {
        console.log("Handle Span Delete");
        this.deleteSpan();
    }            
    
    deleteFunction(){
        console.log('inside delete function');
    }

    render() {
        {console.log("Gallery Field Values Render", this.state.galleryFieldData)}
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
                    
                    
                    {/* {this.state.galleryFieldData.field_url === "" ?
                        <img type="image" src={this.state.galleryFieldData.field_url}/>
                    :
                        <img type="image" style={{width: this.state.galleryFieldData.field_width}, {height: this.state.galleryFieldData.field_height}} src={this.state.galleryFieldData.field_url}/>
                    }

                    {this.state.galleryFieldData.field_url === "" ?
                        <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.galleryRunUploader(event, this)}>Add Image</button>               
                    :
                        <button className="image-close-button" type="button"
                            onClick={(event)=>{
                                this.state.galleryFieldData.field_url = "";
                                this.state.galleryFieldData.field_id = "";
                                this.setState({galleryFieldData: this.state.galleryFieldData});
                            }} 
                        >Clear Image</button>               
                    } */}
                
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