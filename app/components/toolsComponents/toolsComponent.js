import React from 'react';
import axios from 'axios';

class toolsComponent extends React.Component {

    constructor(props){
        super(props);
        this.state= {
            field_groups : [],
            checked_values : [],
            exported_values : [],
            imported_values : [],
        }
    }

    componentDidMount() {
        this.getToolsParams();
    }

    async getToolsParams() {
        var formData = new FormData();
        formData.set('action','getToolsParamsRule');
        try {
            const response = await axios ({
                method : 'post',
                url : ajaxurl,
                data : formData,
                config : {headers : {'Content-Type' : 'multipart/form-data'}}
            });

            if (response.status === 200){
                this.setState({
                    field_groups : response.data,
                })
            }
        }
        catch(e){
            console.log(e);
        }
    }

    handleToggleAll = (event) => {
        var isChecked = event.target.checked;
        const all_values = [];

        if (isChecked){
            this.state.field_groups.map(field => {
                all_values.push(field.ID)
            });
            this.setState({
                checked_values : all_values,
             });
        }
        else{
            this.setState({
                checked_values : [],
            })
        }
    }
    
    checkHandle = (event) => {
        var isChecked = event.target.checked;

        if (isChecked){
            this.setState({
                checked_values : [...this.state.checked_values,event.target.value],
            });
        }
        else {
            const index = this.state.checked_values.indexOf(event.target.value);
            this.state.checked_values.splice(index,1);
            this.setState({
                checked_values : this.state.checked_values,
            });
        } 
    }

    exportHandle = (event) => {
        event.preventDefault();
        if ((this.state.checked_values).length){
            this.postToolsParams();
        }
     }

     async postToolsParams() {
        var formData = new FormData();
        formData.set('action','postToolsParamsRule');
        formData.set('exportField',this.state.checked_values);
        try {
            const response = await axios ({
                method : 'post',
                url : ajaxurl,
                data : formData,
                config : {headers : {'Content-Type' : 'multipart/form-data'}}
            });

            if (response.status === 200){
                this.setState({
                    exported_values : response.data,
                });
                this.downloadFile();
            }
        }
        catch(e){
            console.log(e);
        }
    }

    downloadFile = () => {
        const link = document.createElement('a');

        var string_data = JSON.stringify(this.state.exported_values,null,2);
        let json_data = new Blob([string_data],{type:"application/json"});

        link.href = URL.createObjectURL(json_data);

        const Date_Object = new Date();

        const filename = "ToolsEngine-Export-" + Date_Object.getDate() +"-"+ Date_Object.getMonth() +"-"+ Date_Object.getYear();
        link.download = filename + ".json";

        document.body.appendChild(link);
        link.dispatchEvent(
            new MouseEvent('click', { 
              bubbles: true, 
              cancelable: true, 
              view: window 
            })
          );
        document.body.removeChild(link);
    }

    handleFileUpload = (event) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            this.setState({
                imported_values : JSON.parse(event.target.result),
            });
        }
        reader.readAsText(event.target.files[0]);
    }
 
    importHandle = (event) => {
        event.preventDefault();
        if ((this.state.imported_values).length){
            this.importTools();
        }
    }

    async importTools() {
        var formData = new FormData();
        formData.set('action','importToolsParams');
        formData.set('importedValue',JSON.stringify(this.state.imported_values));
        try {
            const response = await axios ({
                method : 'post',
                url : ajaxurl,
                data : formData,
                config : {header : {'Content-Type' : 'multipart/form-data'}}
            });

            if (response.status === 200){
                document.location.reload();
            }
        }
        catch(e) {
            console.log(e);
        }
    }
    render (){
        return (
            <React.Fragment>
                {/* <h1>Tools Engine Import and Export</h1> */}
                <div id="export">
                    <div>
                        <h2>Select the Field Groups to Export</h2>
                    </div>
                    <div id="export-form">
                        {(this.state.field_groups).length != 0
                        ? 
                        <form onSubmit={this.exportHandle} >
                            <div>
                                <input type="checkbox" 
                                    id="toggleAll"
                                    checked={(this.state.field_groups).length == (this.state.checked_values).length }
                                    onChange={this.handleToggleAll}
                                />
                                <label htmlFor="toggleAll">Toggle All</label>
                            </div>
                            {(this.state.field_groups).map(fields =>
                                <div>
                                    <input type="checkbox" 
                                        id={fields.post_title} 
                                        value={fields.ID} 
                                        checked={(this.state.checked_values).includes(fields.ID)}
                                        onChange={this.checkHandle}
                                    />
                                    <label htmlFor={fields.post_title}>{fields.post_title}</label>
                                </div>
                            )}
                            <div>
                                <button type="submit">Export</button>
                            </div>
                        </form>
                        : 
                        <div>
                            <h5>No Field Groups Found</h5>
                        </div>
                        }
                    </div>
                </div>
                <div id="import">
                    <div>
                        <h2>Import the Field Groups</h2>
                    </div>
                    <div id="import-form">
                        <form onSubmit={this.importHandle} >
                            <div>
                                <input type="file" id="import-file" onChange={this.handleFileUpload} accept=".json"/>
                            </div>
                            <div>
                                <button type="submit">Import</button>
                            </div>
                        </form>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

export default toolsComponent;