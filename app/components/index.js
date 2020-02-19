import React, { Component, useContext, useEffect } from 'react';
import { AppContext } from '../context';
import axios from 'axios';


export default class Index extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            showFieldDetails: false,
        }
        this.styles = {
            headerWrapper: {
                borderBottomColor: 'red',
                borderBottomWidth: 2,
                marginBottom: 30,
            },
            header: {
                fontSize: 36,
                alignSelf: 'auto',
                color: 'red',
            
            },
        };        
    }
    
    
    render() {
        return(
            <>
            <div className="container">
                <table className="table">
                    <tr style={this.styles.headerWrapper} >
                        <th style={{width: "5%"}}>Order</th>
                        <th style={{width: "25%"}}>Label</th>
                        <th style={{width: "25%"}}>Name</th>
                        <th style={{width: "25%"}}>Type</th>
                    </tr>
                    {(!this.state.showFieldDetails) ?
                    <>
                            <tr colspan="100%">
                                <td>No fields. Click the + Add Field button to create your first field.</td>
                            </tr>
                            <tr>
                                <button  style={{align: "rignt"}} type="button" className="btn btn-primary btn-sm" onClick={(event)=>{this.setState({showFieldDetails: true})}}>Add Field</button>
                            </tr>
                    </>
                    : "" }               
                </table>
            </div>
            </>

        )
    }
}
