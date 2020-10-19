import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class FileComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showFileComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="file">File</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.fileIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showFileComponentFields) ? this.setState({showFileComponentFields: false}) : this.setState({showFileComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.fileIndex, 0, {"field_name": "file"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="file" name="file" style={{display: (this.state.showFileComponentFields) ? "none" : "block"}} />
                {(this.state.showFileComponentFields) ?
                <>
                    <label for="filelabel">Field Label</label>
                    <input type="text" id="filelabel" name="filelabel" onChange={(event) => {this.context.displayComponents[this.props.fileIndex]["filelabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="filename">Field Name</label>
                    <input type="text" id="filename" name="filename" onChange={(event) => {this.context.displayComponents[this.props.fileIndex]["filename"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="filerequired">Required</label>
                    <input type="checkbox" id="filerequired" name="filerequired" onClick={(event)=>{ this.context.displayComponents[this.props.fileIndex]["filerequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}