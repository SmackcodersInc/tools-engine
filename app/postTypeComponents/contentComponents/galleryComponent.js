import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class GalleryComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            galleryFieldData: JSON.parse(this.props.galleryFieldParams),
        }  
    }

    galleryRunUploader(event, test) {
        let galleryFrame
        console.log('value', test.state.galleryFieldData.field_values);
        var attachmentIds = test.state.galleryFieldData.field_values !== undefined ? test.state.galleryFieldData.field_values : [];
        var attachmentUrl = test.state.galleryFieldData.field_values !== undefined ? test.state.galleryFieldData.field_values : [];
        event.preventDefault()

        // If the media frame already exists, reopen it.
        if (galleryFrame) {
            galleryFrame.open()
            return
        }

        // Create a new media frame
        galleryFrame = wp.media.frames.file_frame = wp.media({
            title: 'Select',
            button: {
                text: 'Select',
            },
            multiple: true, // Set to true to allow multiple files to be selected  
        })

        galleryFrame.on('select', function() {
            // console.log('custom uploader', frame.state().get('selection').toJSON());
            //attachment = frame.state().get('selection').first().toJSON();

            var attachments = galleryFrame.state().get('selection').map( 
                function( attachment ) {	
                    attachment.toJSON();
                    attachmentUrl.push(attachment.attributes.id);
                    return attachment;
                }
            );
                
            if(attachmentUrl.length > 0){
                var arr = document.querySelectorAll('li');
                arr.forEach((a) => {
                    for(i=0;i<attachmentUrl.length;i++){
                        if(a.getAttribute('data-id') == attachmentUrl[i]){
                            a.style.display = "none";
                        }
                    }
                })
            }
            console.log('attachments', attachments);
            for (var i=0; i<attachments.length; i++) {
				
                var galleryHeight = test.state.galleryFieldData.field_height;
                var galleryWidth = test.state.galleryFieldData.field_width;
                
                var elem = document.createElement("img");
                console.log('elem', elem);
                elem.setAttribute("src", attachments[i].attributes.url);
                elem.setAttribute('id','img'+ attachments[i].attributes.id);
                elem.setAttribute('class','smackImg');
                elem.style.paddingLeft = "10px";
                elem.style.height = galleryHeight;
                elem.style.width = galleryWidth;

                var imgdiv = document.createElement("div");
                imgdiv.setAttribute('class','show-gallery');
                imgdiv.append(elem);
               
                document.getElementById(test.state.galleryFieldData.field_upload_id).append(imgdiv);

                var imgspan = document.createElement("span");
                imgspan.setAttribute('class','delete');
                imgspan.setAttribute('id', attachments[i].attributes.id);
                imgspan.innerHTML = "×";

                imgspan.setAttribute('onclick','doSomething();'); // for FF
                imgspan.onclick = function() {doSomething(
                    console.log('chandini')
                );}; // for IE

               // imgspan.setAttribute('onclick', "deleteFunction()");
               // var deleteElement = document.getElementsByClassName('delete'); // grab a reference to your element
                //imgspan.addEventListener('click', this.deleteFunction()); // associate the function above with the click event

                imgdiv.append(imgspan);

                attachmentIds.push(attachments[i].attributes.id);

                console.log('attachmentIds before',attachmentIds );
            }

            
            test.state.galleryFieldData.field_values = attachmentIds;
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
        galleryFrame.open()
    }

    deleteFunction(){
        console.log('inside delete function');
    }

    render() {
        {console.log("Inside gallery Field")}

        return(
            (this.state.galleryFieldData.field_pagetype ==="post") ?
                <div className="tools-engine mb-3" id="image">
                    <label style={{fontWeight: "bold"}} for="image">{this.state.galleryFieldData.field_label}</label><br></br>                
                    {(this.state.galleryFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.galleryFieldData.field_instructions}</p> : ""}

                    <input type="hidden" id={this.state.galleryFieldData.field_hidden_id} name={this.state.galleryFieldData.field_name}  value={this.state.galleryFieldData.field_values} ></input> 
                    
                    <div class="galleryAppend" id={this.state.galleryFieldData.field_upload_id} style={{height: "300px", border: "#EEEEEE solid 1px"}}></div>
                    
                    <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.galleryRunUploader(event, this)}>Add to Gallery</button>               
                    
                    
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
                    {(this.state.galleryFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.galleryFieldData.field_instructions}</p> : ""}
                    
                    <input type="hidden" id="image-hidden" name={this.state.galleryFieldData.field_name}  value={this.state.galleryFieldData.field_id} ></input> 
                    {this.state.galleryFieldData.field_url === "" ?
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
                    }
                </div>
            :
            (this.state.galleryFieldData.field_pagetype ==="user" || this.state.galleryFieldData.field_pagetype ==="taxonomy-edit") ?
                <table className="form-table">
                    <tr>
                        <th style={{fontWeight: "bold"}} for="image">{this.state.galleryFieldData.field_label}</th><br></br>                
                        {(this.state.galleryFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.galleryFieldData.field_instructions}</p> : ""}
                        <td>
                            <input type="hidden" id="image-hidden" name={this.state.galleryFieldData.field_name}  value={this.state.galleryFieldData.field_id} ></input> 
                
                            {this.state.galleryFieldData.field_url === "" ?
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