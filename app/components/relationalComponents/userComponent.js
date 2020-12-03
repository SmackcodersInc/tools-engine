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
            <i className="fa fa-times float-right" 
                aria-hidden="true" 
                onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.userIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                        }
            ></i>
            <i className="fa fa-pencil float-right" 
                aria-hidden="true" 
                onClick={(event) => { 
                                        if(this.state.showCloseField) { 
                                            this.setState({showCloseField: false}); 
                                        } 
                                        else { 
                                            this.setState({showCloseField: true}); 
                                        } 
                                        (this.state.showUserComponentFields) ? 
                                            this.setState({showUserComponentFields: false}) : 
                                            this.setState({showUserComponentFields: true})
                                    }
                        } 
            ></i>
            <i className="fa fa-copy float-right" 
                onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.userIndex, 0, {"field_name": "user"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                        }
            ></i>
            <input 
                className="form-control" 
                type="text" 
                id="user" 
                className="form-control" 
                name="user" 
                style={{display: (this.state.showUserComponentFields) ? "none" : "block"}} 
            />
            
            {(this.state.showUserComponentFields) ?
            <div className = "container">
                <div className="row justify-content-md-center">
                    <div className="col-md-12 text-center">
                        <div className="form-group">
                            <label for="userlabel"><b>Field Label</b></label>
                            <input 
                                className="form-control" 
                                type="text" 
                                id="userlabel" 
                                name="userlabel" 
                                value={this.context.displayComponents[this.props.userIndex]["userLabel"]}
                                onChange={(event) => {
                                                    this.context.displayComponents[this.props.userIndex]["userLabel"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group">
                            <label for="username"><b>Field Name</b></label>
                            <input 
                                className="form-control" 
                                type="text" 
                                id="username" 
                                name="username" 
                                value={this.context.displayComponents[this.props.userIndex]["userName"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.userIndex]["userName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div class="form-group">
                            <label for="userinstructions" className="mr-2"><b>Instructions</b></label>
                            <textarea 
                                className="form-control text-center" 
                                id="userinstructions" 
                                name="userinstructions" rows="4" cols="25" 
                                value={this.context.displayComponents[this.props.userIndex]["userInstructions"]}
                                onChange={(event)=>{ 
                                                    this.context.displayComponents[this.props.userIndex]["userInstructions"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <div className="form-group"> 
                            <label for="userrequired"><b>Required</b></label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="userrequired" 
                                name="userrequired" 
                                value={this.context.displayComponents[this.props.userIndex]["userRequired"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.userIndex]["userRequired"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group"> 
                            <label><b>Filter by Role</b></label>
                            <Select 
                                value={this.context.displayComponents[this.props.userIndex]["userAreaNewLines"]}
                                options={this.optionsUserRole} 
                                isMulti = {true}
                                onChange={(value) => { 
                                                        this.context.displayComponents[this.props.userIndex]["userAreaNewLines"] = value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            >
                            </Select>
                        </div>
                        <div className="form-group"> 
                            <label><b>Allow Null</b></label>
                            <label className ="switch">
                            <input 
                                type="checkbox"
                                value={this.context.displayComponents[this.props.userIndex]["userAllowNull"]} 
                                onClick={(event)=>{
                                                    this.context.displayComponents[this.props.userIndex]["userAllowNull"] = event.target.checked; 
                                                    console.log("Display Components", this.context.displayComponents);
                                                    if(event.target.checked){
                                                        this.setState({conditionalLogic: "yes"}); 
                                                    }else{
                                                        this.setState({conditionalLogic: "no"}); 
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
                            <input 
                                type="checkbox" 
                                value={this.context.displayComponents[this.props.userIndex]["userSelectMultipleValues"]}
                                onClick={(event)=>{
                                                    this.context.displayComponents[this.props.userIndex]["userSelectMultipleValues"] = event.target.checked; 
                                                    console.log("Display Components", this.context.displayComponents);
                                                    if(event.target.checked){   
                                                        this.setState({conditionalLogic: "yes"}); 
                                                    }else{
                                                        this.setState({conditionalLogic: "no"}); 
                                                    }
                                                }
                                        }
                            />
                            <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                            </label>
                        </div>
                        <div className="form-group"> 
                            <label><b>Return Format</b></label><br></br>
                            
                            <input 
                                type="radio" 
                                id="valuereturnvalue" 
                                value="valuereturnvalue"
                                checked={this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]} 
                                onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"] = false; 
                                                            this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"] = false;
                                                            this.context.displayComponents[this.props.userIndex]["userRadioButtonReturnFormat"]=[
                                                                {"userarray": this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]},
                                                                {"userobject": this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"]},
                                                                {"userid": this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"]},
                                                            ];  
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            />
                            <label for="valuereturnvalue">User Array</label>
                            
                            <input 
                                type="radio" 
                                id="labelreturnvalue" 
                                value="labelreturnvalue"
                                checked={this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"]}
                                onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"] = false; 
                                                            this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"] = false; 
                                                            this.context.displayComponents[this.props.userIndex]["userRadioButtonReturnFormat"]=[
                                                                {"userarray": this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]},
                                                                {"userobject": this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"]},
                                                                {"userid": this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"]},
                                                            ]; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        } 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        } 
                            />
                            <label for="labelreturnvalue">User Object</label>
                          
                            <input 
                                type="radio" 
                                id="botharrayreturnvalue" 
                                value="botharrayreturnvalue"
                                checked={this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"]} 
                                onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"] = false; 
                                                            this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"] = false; 
                                                            this.context.displayComponents[this.props.userIndex]["userRadioButtonReturnFormat"]=[
                                                                {"userarray": this.context.displayComponents[this.props.userIndex]["radiobuttonUserArray"]},
                                                                {"userobject": this.context.displayComponents[this.props.userIndex]["radiobuttonUserObject"]},
                                                                {"userid": this.context.displayComponents[this.props.userIndex]["radiobuttonUserId"]},
                                                            ]; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        } 
                            />
                            <label for="botharrayreturnvalue">User Id</label>
                         
                        </div>
                        <div className="form-group">
                            <label for="userareaconditional"><b>Conditional Logic</b></label><br></br>
                            <label className="switch" for="userareaconditionallogic">
                            <input 
                                type="checkbox" 
                                id="userareaconditionallogic" 
                                name="userareaconditionallogic" 
                                value={this.context.displayComponents[this.props.userIndex]["userAreaConditionalLogic"]}
                                onClick={(event)=>{
                                                    this.context.displayComponents[this.props.userIndex]["userAreaConditionalLogic"] = event.target.checked;  
                                                    console.log("Display Components", this.context.displayComponents);
                                                    if(event.target.checked) { 
                                                        this.setState({toggleDisplay: "yes"}); 
                                                    } 
                                                    else {
                                                        this.setState({toggleDisplay: "no"}); 
                                                    }
                                                }
                                        }
                            />
                            <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                            </label>
                        </div>
                        <div className="form-group">   
                            <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="userareawrapperattributeswidth" 
                                            name="userareawrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesId"]}
                                                                ] 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="userareawrapperattributesclass" 
                                            name="userareawrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesClass"] = event.target.value; 
                                                                this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesId"]}
                                                                ] 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input><br></br>
                                    </div>
                                    <div className="ml-5">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="userareawrapperattributesid" 
                                            name="userareawrapperattributesid" 
                                            value={this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.userIndex]["userAreaWrapperAttributesId"]}
                                                                ] 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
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
            <button 
                type="button" 
                className="btn btn-light btn-sm border float-bottom text-center" 
                onClick={(event)=>{ 
                                    this.setState({ showCloseField: false}); 
                                    (this.state.showUserComponentFields) ? 
                                        this.setState({showUserComponentFields: false}) : 
                                        this.setState({showUserComponentFields: true}); 
                                }
                        } 
            >
                Close Field
            </button>
        : "" }
        </div> 
        );
    }
}
