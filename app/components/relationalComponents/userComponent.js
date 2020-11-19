import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Select from 'react-select';

export default class UserComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
        this.state = {
            showUserComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        },
        this.optionsUserRole = [
            {
                options: [                
                    { label: "Administrator", value: "Administrator" },
                    { label: "Author", value: "Author" },
                    { label: "Editor", value: "Editor" },
                    { label: "Contributor", value: "Contributor" },
                    { label: "Subscriber", value: "Subscriber" },
                    { label: "Customer", value: "Customer" },
                    { label: "Shop manager", value: "Shop manager" },
                ]
            },
        ];
    }

    render() {
        return(
            <div className="border rounded" id="text">
            <label for="user">User</label><br></br>
            <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.userIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
            <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => { if(this.state.showCloseField) { this.setState({showCloseField: false}); } else { this.setState({showCloseField: true}); } (this.state.showUserComponentFields) ? this.setState({showUserComponentFields: false}) : this.setState({showUserComponentFields: true})}} ></i>
            <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.userIndex, 0, {"field_name": "user"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
            <input className="form-control" type="text" id="user" className="form-control" name="user" style={{display: (this.state.showUserComponentFields) ? "none" : "block"}} />
            {(this.state.showUserComponentFields) ?
            <div className = "container">
                <div className="row justify-content-md-center">
                    <div className="col-md-12 text-center">
                        <div className="form-group">
                            <label for="userlabel"><b>Field Label</b></label>
                            <input className="form-control" type="text" id="userlabel" name="userlabel" 
                                onChange={(event) => {this.context.displayComponents[this.props.userIndex]["userlabel"] = event.target.value; 
                                console.log("Display Components", this.context.displayComponents); }}
                            /><br></br>
                        </div>
                        <div className="form-group">
                            <label for="username"><b>Field Name</b></label>
                            <input className="form-control" type="text" id="username" name="username" 
                                onChange={(event) => {this.context.displayComponents[this.props.userIndex]["username"] = event.target.value; 
                                console.log("Display Components", this.context.displayComponents); }}
                            /><br></br>
                        </div>
                        <div className="form-group"> 
                            <label for="userrequired"><b>Required</b></label>
                            <input className="form-control" type="checkbox" id="userrequired" name="userrequired" 
                                onChange={(event) => {this.context.displayComponents[this.props.userIndex]["userrequired"] = event.target.value; 
                                console.log("Display Components", this.context.displayComponents); }}
                            /><br></br>
                        </div>
                        <div className="form-group"> 
                            <label><b>Filter by Role</b></label>
                            <Select options={this.optionsUserRole} 
                                onChange={(value) => { this.context.displayComponents[this.props.userIndex]["userareanewlines"] = value; 
                                console.log("Display Components", this.context.displayComponents); }}>
                            </Select>
                        </div>
                        <div className="form-group"> 
                            <label><b>Allow Null</b></label>
                            <label className ="switch">
                            <input type="checkbox" 
                                onClick={(event)=>{
                                    if(event.target.checked){
                                        this.setState({conditionalLogic: "yes"}); 
                                        this.context.displayComponents[this.props.userIndex]["userallownull"] = 1; 
                                        console.log("Display Components", this.context.displayComponents); 
                                    }else{
                                        this.setState({conditionalLogic: "no"}); 
                                        this.context.displayComponents[this.props.userIndex]["userallownull"] = 0; 
                                        console.log("Display Components", this.context.displayComponents); 
                                    }
                                }
                                }
                            />
                            <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                            </label>
                        </div>
                        <div className="form-group"> 
                            <label><b>Select Multiple Values</b></label>
                            <label className ="switch">
                            <input type="checkbox" 
                                onClick={(event)=>{
                                    if(event.target.checked){   
                                        this.setState({conditionalLogic: "yes"}); 
                                        this.context.displayComponents[this.props.userIndex]["userselectmultiplevalues"] = 1; 
                                        console.log("Display Components", this.context.displayComponents); 
                                    }else{
                                        this.setState({conditionalLogic: "no"}); 
                                        this.context.displayComponents[this.props.userIndex]["userselectmultiplevalues"] = 0; 
                                        console.log("Display Components", this.context.displayComponents); 
                                    }
                                }
                                }
                            />
                            <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                            </label>
                        </div>
                        <div className="form-group"> 
                            <label><b>Return Format</b></label><br></br>
                            
                            <input type="radio" id="valuereturnvalue" value="valuereturnvalue" 
                                checked={(this.context.displayComponents[this.props.userIndex]["radiobuttonvalue"] == 1) ? true : false} 
                                    onClick={(event) => { if(event.target.checked){
                                        this.context.displayComponents[this.props.userIndex]["radiobuttonvalue"] = 1; 
                                        this.context.displayComponents[this.props.userIndex]["radiobuttonlabel"] = 0; 
                                        this.context.displayComponents[this.props.userIndex]["radiobuttonboth"] = 0; 
                                    this.context.setValueRadioButtonArray(this.context.displayComponents[this.props.userIndex]["radiobuttonvalue"]); 
                                    this.context.setLabelRadioButtonArray(this.context.displayComponents[this.props.userIndex]["radiobuttonlabel"]); 
                                    this.context.setBothArrayRadioButtonArray(this.context.displayComponents[this.props.userIndex]["radiobuttonboth"]);
                                    this.context.displayComponents[this.props.userIndex]["radiobuttonreturnvalue"] = [
                                        {"value" : this.context.displayComponents[this.props.userIndex]["radiobuttonvalue"]}, 
                                        {"label": this.context.displayComponents[this.props.userIndex]["radiobuttonlabel"]}, 
                                        {"bothArray": this.context.displayComponents[this.props.userIndex]["radiobuttonboth"]} ];
                                    console.log("Display Components", this.context.displayComponents); } }}/>
                            <label for="valuereturnvalue">Value</label>
                            
                            <input type="radio" id="labelreturnvalue" value="labelreturnvalue" 
                                checked={(this.context.displayComponents[this.props.userIndex]["radiobuttonlabel"] == 1) ? true : false}
                                    onClick={(event) => { if(event.target.checked) { 
                                        this.context.displayComponents[this.props.userIndex]["radiobuttonlabel"] = 1; 
                                        this.context.displayComponents[this.props.userIndex]["radiobuttonboth"] = 0; 
                                        this.context.displayComponents[this.props.userIndex]["radiobuttonvalue"] = 0; 
                                    this.context.setLabelRadioButtonArray(this.context.displayComponents[this.props.userIndex]["radiobuttonlabel"]); 
                                    this.context.setBothArrayRadioButtonArray(this.context.displayComponents[this.props.userIndex]["radiobuttonboth"]); 
                                    this.context.setValueRadioButtonArray(this.context.displayComponents[this.props.userIndex]["radiobuttonvalue"]); 
                                    this.context.displayComponents[this.props.userIndex]["radiobuttonreturnvalue"] = [
                                        {"value" : this.context.displayComponents[this.props.userIndex]["radiobuttonvalue"]}, 
                                        {"label": this.context.displayComponents[this.props.userIndex]["radiobuttonlabel"]}, 
                                        {"bothArray": this.context.displayComponents[this.props.userIndex]["radiobuttonboth"]} ]; 
                                    console.log("Display Components", this.context.displayComponents); } }} />
                            <label for="labelreturnvalue">Label</label>
                          
                            <input type="radio" id="botharrayreturnvalue" value="botharrayreturnvalue" 
                                checked={(this.context.displayComponents[this.props.userIndex]["radiobuttonboth"] == 1) ? true : false} 
                                    onClick={(event) => { if(event.target.checked){
                                        this.context.displayComponents[this.props.userIndex]["radiobuttonboth"] = 1; 
                                        this.context.displayComponents[this.props.userIndex]["radiobuttonvalue"] = 0; 
                                        this.context.displayComponents[this.props.userIndex]["radiobuttonlabel"] = 0; 
                                    this.context.setBothArrayRadioButtonArray(this.context.displayComponents[this.props.userIndex]["radiobuttonboth"]); 
                                    this.context.setValueRadioButtonArray(this.context.displayComponents[this.props.userIndex]["radiobuttonvalue"]); 
                                    this.context.setLabelRadioButtonArray(this.context.displayComponents[this.props.userIndex]["radiobuttonlabel"]); 
                                    this.context.displayComponents[this.props.userIndex]["radiobuttonreturnvalue"] = [
                                        {"value" : this.context.displayComponents[this.props.userIndex]["radiobuttonvalue"]}, 
                                        {"label": this.context.displayComponents[this.props.userIndex]["radiobuttonlabel"]}, 
                                        {"bothArray": this.context.displayComponents[this.props.userIndex]["radiobuttonboth"]} ]; 
                                    console.log("Display Components", this.context.displayComponents); } }} />
                            <label for="botharrayreturnvalue">Both (Array)</label>
                         
                        </div>
                        <div className="form-group">
                                        <label for="userareaconditional"><b>Conditional Logic</b></label><br></br>
                                        <label className="switch" for="userareaconditionallogic">
                                        <input type="checkbox" id="userareaconditionallogic" name="userareaconditionallogic" 
                                            onClick={(event)=>{this.context.displayComponents[this.props.userIndex]["userareaconditionallogic"] = event.target.checked;  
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
                                        <input className="form-control" type="number" id="userareawrapperattributeswidth" name="userareawrapperattributeswidth" 
                                            onChange={(event)=>{ this.context.displayComponents[this.props.userIndex]["userareawrapperattributeswidth"] =event.target.value; 
                                            console.log("Display Components", this.context.displayComponents);}}>
                                        </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input className="form-control" type="text" id="userareawrapperattributesclass" name="userareawrapperattributesclass" 
                                            onChange={(event)=>{ this.context.displayComponents[this.props.userIndex]["userareawrapperattributesclass"] = event.target.value; 
                                            console.log("Display Components", this.context.displayComponents);}}>
                                        </input><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input className="form-control" type="text" id="userareawrapperattributesid" name="userareawrapperattributesid" 
                                            onChange={(event)=>{ this.context.displayComponents[this.props.userIndex]["userareawrapperattributesid"] =event.target.value; 
                                            console.log("Display Components", this.context.displayComponents);}}>
                                        </input>
                                    </div>
                                </div>
                        </div>
                    </div>
                </div>
            </div>
            : "" 
        }
        {(this.state.showCloseField) ?
            <button type="button" className="btn btn-light btn-sm border float-bottom text-center" onClick={(event)=>{ this.setState({ showCloseField: false}); (this.state.showUserComponentFields) ? this.setState({showUserComponentFields: false}) : this.setState({showUserComponentFields: true}); }} >Close Field</button>
            : "" }
        </div> 
        );
    }
}
