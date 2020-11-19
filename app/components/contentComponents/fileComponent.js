import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class FileComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showFileComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="file">File</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.fileIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showFileComponentFields) ? this.setState({showFileComponentFields: false}) : this.setState({showFileComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.fileIndex, 0, {"field_name": "file"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input className="form-control" type="text" id="file" name="file" style={{display: (this.state.showFileComponentFields) ? "none" : "block"}} />
                {(this.state.showFileComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="filelabel">Field Label</label>
                                <input className="form-control" type="text" id="filelabel" name="filelabel" 
                                    onChange={(event) => {this.context.displayComponents[this.props.fileIndex]["filelabel"] = event.target.value; 
                                    console.log("Display Components", this.context.displayComponents); }}
                                /><br></br>
                            </div>
                            <div className="form-group"> 
                                <label for="filename">Field Name</label>
                                <input className="form-control" type="text" id="filename" name="filename" 
                                    onChange={(event) => {this.context.displayComponents[this.props.fileIndex]["filename"] = event.target.value; 
                                    console.log("Display Components", this.context.displayComponents); }}
                                /><br></br>
                            </div>
                            <div className="form-group">    
                                <label for="filerequired">Required</label>
                                <input className="form-control" type="checkbox" id="filerequired" name="filerequired" 
                                    onClick={(event)=>{ this.context.displayComponents[this.props.fileIndex]["filerequired"] = event.target.checked; 
                                    console.log("Display Components", this.context.displayComponents);}} 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="fileinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea className="form-control text-center" id="fileinstructions" name="fileinstructions" rows="4" cols="25"
                                    onChange={(event)=>{ this.context.displayComponents[this.props.fileIndex]["fileinstructions"] = event.target.value; 
                                    console.log("Display Components", this.context.displayComponents); }} 
                                /><br></br>
                            </div> 
                            <div className="form-group">
                                <label for="filerequired"><b>Required</b></label><br></br>
                                <label className="switch" for="filerequired">
                                    <input type="checkbox" id="filerequired" name="filerequired" 
                                        onClick={(event)=>{this.context.displayComponents[this.props.fileIndex]["filerequired"] = event.target.checked;  
                                        if(event.target.checked) { this.setState({toggleDisplay: "yes"}); } 
                                        else {this.setState({toggleDisplay: "no"}); }}}
                                    />
                                    <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                                </label>
                            </div>
                            <div className="form-group"> 
                                <label><b>Return Format</b></label><br></br>
                                
                                    <input type="radio" id="filearrayreturnvalue" value="filearrayreturnvalue" 
                                    checked={(this.context.displayComponents[this.props.fileIndex]["radiobuttonfilearray"] == 1) ? true : false} 
                                        onClick={(event) => { if(event.target.checked){
                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonfilearray"] = 1; 
                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonfileurl"] = 0; 
                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonfileid"] = 0; 
                                        this.context.setFileArrayFileArray(this.context.displayComponents[this.props.fileIndex]["radiobuttonfilearray"]); 
                                        this.context.setFileUrlFileArray(this.context.displayComponents[this.props.fileIndex]["radiobuttonfileurl"]); 
                                        this.context.setFileIdFileArray(this.context.displayComponents[this.props.fileIndex]["radiobuttonfileid"]);
                                        this.context.displayComponents[this.props.fileIndex]["radiobuttonreturnvalue"] = [
                                            {"value" : this.context.displayComponents[this.props.fileIndex]["radiobuttonfilearray"]}, 
                                            {"label": this.context.displayComponents[this.props.fileIndex]["radiobuttonfileurl"]}, 
                                            {"bothArray": this.context.displayComponents[this.props.fileIndex]["radiobuttonfileid"]} ];
                                        console.log("Display Components", this.context.displayComponents); } }}/>
                                <label for="filearrayreturnvalue">File Array</label>
                                
                                <input type="radio" id="fileurlreturnvalue" value="fileurlreturnvalue" 
                                    checked={(this.context.displayComponents[this.props.fileIndex]["radiobuttonfileurl"] == 1) ? true : false}
                                        onClick={(event) => { if(event.target.checked) { 
                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonfileurl"] = 1; 
                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonfileid"] = 0; 
                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonfilearray"] = 0; 
                                        this.context.setFileUrlFileArray(this.context.displayComponents[this.props.fileIndex]["radiobuttonfileurl"]); 
                                        this.context.setFileIdFileArray(this.context.displayComponents[this.props.fileIndex]["radiobuttonfileid"]); 
                                        this.context.setFileArrayFileArray(this.context.displayComponents[this.props.fileIndex]["radiobuttonfilearray"]); 
                                        this.context.displayComponents[this.props.fileIndex]["radiobuttonreturnvalue"] = [
                                            {"value" : this.context.displayComponents[this.props.fileIndex]["radiobuttonfilearray"]}, 
                                            {"label": this.context.displayComponents[this.props.fileIndex]["radiobuttonfileurl"]}, 
                                            {"bothArray": this.context.displayComponents[this.props.fileIndex]["radiobuttonfileid"]} ]; 
                                        console.log("Display Components", this.context.displayComponents); } }} />
                                <label for="fileurlreturnvalue">File url</label>
                            
                                <input type="radio" id="fileidarrayreturnvalue" value="fileidarrayreturnvalue" 
                                    checked={(this.context.displayComponents[this.props.fileIndex]["radiobuttonfileid"] == 1) ? true : false} 
                                        onClick={(event) => { if(event.target.checked){
                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonfileid"] = 1; 
                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonfilearray"] = 0; 
                                            this.context.displayComponents[this.props.fileIndex]["radiobuttonfileurl"] = 0; 
                                        this.context.setFileIdFileArray(this.context.displayComponents[this.props.fileIndex]["radiobuttonfileid"]); 
                                        this.context.setFileArrayFileArray(this.context.displayComponents[this.props.fileIndex]["radiobuttonfilearray"]); 
                                        this.context.setFileUrlFileArray(this.context.displayComponents[this.props.fileIndex]["radiobuttonfileurl"]); 
                                        this.context.displayComponents[this.props.fileIndex]["radiobuttonreturnvalue"] = [
                                            {"value" : this.context.displayComponents[this.props.fileIndex]["radiobuttonfilearray"]}, 
                                            {"label": this.context.displayComponents[this.props.fileIndex]["radiobuttonfileurl"]}, 
                                            {"bothArray": this.context.displayComponents[this.props.fileIndex]["radiobuttonfileid"]} ]; 
                                        console.log("Display Components", this.context.displayComponents); } }} />
                                <label for="fileidarrayreturnvalue">File id</label>
                            </div>
                            <div className="form-group">
                                <label><b>Library</b></label><br></br>
                                <input type="radio" id="libraryall" value="libraryall" 
                                    checked={(this.context.displayComponents[this.props.fileIndex]["libraryall"] == 1) ? true : false} 
                                    onClick={(event)=>{ if(event.target.checked) { 
                                        this.context.displayComponents[this.props.fileIndex]["libraryall"] = 1; 
                                        this.context.displayComponents[this.props.fileIndex]["libararyuploadtopost"] = 0; 
                                    this.context.setAllFileArray(this.context.displayComponents[this.props.fileIndex]["libraryall"]); 
                                    this.context.setUploadedToPostFileArray(this.context.displayComponents[this.props.fileIndex]["libararyuploadtopost"]); 
                                    this.context.displayComponents[this.props.fileIndex]["libary"]=[
                                        {"all": this.context.displayComponents[this.props.fileIndex]["libraryall"]},
                                        {"uploadedToPost": this.context.displayComponents[this.props.fileIndex]["libararyuploadtopost"]}]; 
                                    console.log("Display Components", this.context.displayComponents); } }}
                                />
                                <label for="libraryall">All</label>

                                <input type="radio" id="libraryall" value="libraryall" 
                                    checked={(this.context.displayComponents[this.props.fileIndex]["libararyuploadtopost"] == 1) ? true : false} 
                                    onClick={(event)=>{ if(event.target.checked) { 
                                        this.context.displayComponents[this.props.fileIndex]["libararyuploadtopost"] = 1; 
                                        this.context.displayComponents[this.props.fileIndex]["libraryall"] = 0; 
                                    this.context.setUploadedToPostFileArray(this.context.displayComponents[this.props.fileIndex]["libararyuploadtopost"]); 
                                    this.context.setAllFileArray(this.context.displayComponents[this.props.fileIndex]["libraryall"]); 
                                    this.context.displayComponents[this.props.fileIndex]["libary"]=[
                                        {"all": this.context.displayComponents[this.props.fileIndex]["libararyuploadtopost"]},
                                        {"uploadedToPost": this.context.displayComponents[this.props.fileIndex]["libraryall"]}]; 
                                    console.log("Display Components", this.context.displayComponents); } }}
                                />
                                <label for="libraryall">Uploaded to post</label>
                            </div>
                            <div className="form-group">   
                                <label><b>Minimum</b></label><br></br>
                                    <label className="border mb-0">File size</label> 
                                    <input type="number" id="fileminimumsize" name="fileminimumsize" 
                                        onChange={(event)=>{ this.context.displayComponents[this.props.fileIndex]["fileminimumsize"] =event.target.value; 
                                        console.log("Display Components", this.context.displayComponents);}}>
                                    </input>
                                    <label className="border mb-0 ">MB</label><br></br>
                            </div>
                            <div className="form-group">   
                                <label><b>Maximum</b></label><br></br>
                                    <label className="border mb-0">File size</label>
                                    <input type="number" id="filemaximumsize" name="filemaximumsize" 
                                        onChange={(event)=>{ this.context.displayComponents[this.props.fileIndex]["filemaximumsize"] =event.target.value; 
                                        console.log("Display Components", this.context.displayComponents);}}>
                                    </input>
                                    <label className="border mb-0 ">MB</label><br></br>
                            </div>
                            <div className="form-group">
                                <label for="filefiletype">Allowed file types</label>
                                <input className="form-control" type="text" id="filefiletype" name="filefiletype" 
                                    onChange={(event) => {this.context.displayComponents[this.props.fileIndex]["filefiletype"] = event.target.value; 
                                    console.log("Display Components", this.context.displayComponents); }}
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="fileconditional"><b>Conditional Logic</b></label><br></br>
                                <label className="switch" for="fileconditionallogic">
                                <input type="checkbox" id="fileconditionallogic" name="fileconditionallogic" 
                                    onClick={(event)=>{this.context.displayComponents[this.props.fileIndex]["fileconditionallogic"] = event.target.checked;  
                                    if(event.target.checked) { this.setState({toggleDisplay: "yes"}); } 
                                    else {this.setState({toggleDisplay: "no"}); }}}
                                />
                                <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                                </label>
                            </div>
                            <div className="form-group">   
                                <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                        <input className="form-control" type="number" id="filewrapperattributeswidth" name="filewrapperattributeswidth" 
                                            onChange={(event)=>{ this.context.displayComponents[this.props.fileIndex]["filewrapperattributeswidth"] =event.target.value; 
                                            console.log("Display Components", this.context.displayComponents);}}>
                                        </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input className="form-control" type="text" id="filewrapperattributesclass" name="filewrapperattributesclass" 
                                            onChange={(event)=>{ this.context.displayComponents[this.props.fileIndex]["filewrapperattributesclass"] = event.target.value; 
                                            console.log("Display Components", this.context.displayComponents);}}>
                                        </input><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input className="form-control" type="text" id="filewrapperattributesid" name="filewrapperattributesid" 
                                            onChange={(event)=>{ this.context.displayComponents[this.props.fileIndex]["filewrapperattributesid"] =event.target.value; 
                                            console.log("Display Components", this.context.displayComponents);}}>
                                        </input>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> 
                : "" }
                {(this.state.showCloseField) ?
                    <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showFileComponentFields) ? this.setState({showFileComponentFields: false}) : this.setState({showFileComponentFields: true}); }} >Close Field</button>
                    : "" }
            </div> 
        );
    }
}