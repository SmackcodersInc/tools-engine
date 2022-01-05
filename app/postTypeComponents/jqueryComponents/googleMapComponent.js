import React, { Component} from 'react';
import { AppContext } from '../../context.js';
import MapPicker from 'react-google-map-picker';

export default class GoogleMapComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            defaultLocation:{
                            lat: (JSON.parse(this.props.googleMapFieldParams).field_latitude) !== "" ? parseFloat(JSON.parse(this.props.googleMapFieldParams).field_latitude) : 8.719911, 
                            lng: (JSON.parse(this.props.googleMapFieldParams).field_longitude) !== "" ? parseFloat(JSON.parse(this.props.googleMapFieldParams).field_longitude): 77.740626,
                        }, 
            location:{lat: '', lng: ''}, 
            defaultZoom:  (JSON.parse(this.props.googleMapFieldParams).field_zoom) !== "" ? parseFloat(JSON.parse(this.props.googleMapFieldParams).field_zoom) : 10,
            zoom: (JSON.parse(this.props.googleMapFieldParams).field_zoom) !== "" ? parseFloat(JSON.parse(this.props.googleMapFieldParams).field_zoom) : 10, 
            googleMapFieldData: JSON.parse(this.props.googleMapFieldParams),
            mapValue:{
                "lat" : (JSON.parse(this.props.googleMapFieldParams).field_latitude) !== "" ?       parseFloat(JSON.parse(this.props.googleMapFieldParams).field_latitude) : 8.719911,
                "lng" : (JSON.parse(this.props.googleMapFieldParams).field_longitude) !== "" ? parseFloat(JSON.parse(this.props.googleMapFieldParams).field_longitude): 77.740626,
                "zoom" : (JSON.parse(this.props.googleMapFieldParams).field_zoom) !== "" ? parseFloat(JSON.parse(this.props.googleMapFieldParams).field_zoom) : 10,
            },
        }  
    }

    componentDidUpdate(prevProps){        
        if (prevProps.googleMapFieldParams !== this.props.googleMapFieldParams) {
            this.setState({googleMapFieldData: JSON.parse(this.props.googleMapFieldParams)})
        }
    }

    handleChangeLocation (lat, lng){
        this.setState({location:{lat:lat,lng:lng}});
        this.setState({mapValue: {"lat":this.state.location.lat,"lng":this.state.location.lng,"zoom":this.state.zoom}})
    }
    
    handleChangeZoom (newZoom){
        console.log("Change Zoom")
        this.setState({zoom:newZoom})
        this.setState({mapValue: {"lat":this.state.location.lat,"lng":this.state.location.lng,"zoom":this.state.zoom}})
    }

    handleResetLocation(){
        this.setState({location:{lat:8.719911,lng:77.740626}})
        this.setState({defaultLocation: {lat:8.719911,lng:77.740626}});
        this.setState({zoom:10});
        this.setState({mapValue: {"lat":this.state.location.lat,"lng":this.state.location.lng,"zoom":this.state.zoom}})
    }

    render() {             
        return(
            (this.state.googleMapFieldData.field_pagetype === "post") ?
            <div>
                <label style={{fontWeight: "bold",marginBottom:"10px"}} for="googlemap">{this.state.googleMapFieldData.field_label}{(this.state.googleMapFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.googleMapFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.googleMapFieldData.field_label} value is required</div> : ""}
               {(this.state.googleMapFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.googleMapFieldData.field_instructions}</p> : ""}
                <button className="mb-2 map_reset" type ="button" onClick={this.handleResetLocation.bind(this)}>Reset Location</button><br></br>
                <label className="mb-2 ml-3">Latitute : </label><input className="mb-2 ml-3" type='text' value={(this.state.location.lat !=="")? this.state.location.lat : this.state.defaultLocation.lat} disabled/>
                <label className="mb-2 ml-3">Longitute : </label><input className="mb-2 ml-3" type='text'value={(this.state.location.lng !=="")? this.state.location.lng : this.state.defaultLocation.lng} disabled/>
                <label className="mb-2 ml-3">Zoom : </label><input className="mb-2 ml-3" type='text' value={(this.state.zoom !== "")? this.state.zoom:this.state.defaultZoom}  disabled/>
                <input type="hidden" id="google-map-hidden" name={this.state.googleMapFieldData.field_name}  value={JSON.stringify(this.state.mapValue)}/>
                <MapPicker 
                    defaultLocation={this.state.defaultLocation}
                    zoom={this.state.zoom}
                    style={{height:'400px'}}
                    onChangeLocation={this.handleChangeLocation.bind(this)} 
                    onChangeZoom={this.handleChangeZoom.bind(this)}
                    apiKey='AIzaSyDAaA41Y0O4dm2LIo5d_xyFL3OX5rZ8gEU'
                />
            </div>
            :
            (this.state.googleMapFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th><label style={{fontWeight: "bold",marginBottom:"10px"}} for="googlemap">{this.state.googleMapFieldData.field_label}</label><br></br></th>
                    <td>
                        <button className="mb-2 map_reset" type="button" onClick={this.handleResetLocation.bind(this)}>Reset Location</button>
                        <label className="mb-2 ml-2">Latitute : </label><input className="mb-2 ml-2" type='text' style={{width:'60px'}} value={(this.state.location.lat !=="")? this.state.location.lat : this.state.defaultLocation.lat} disabled/>
                        <label className="mb-2 ml-2">Longitute : </label><input className="mb-2 ml-2" type='text' style={{width:'60px'}} value={(this.state.location.lng !=="")? this.state.location.lng : this.state.defaultLocation.lng} disabled/>
                        <label className="mb-2 ml-2">Zoom : </label><input className="mb-2 ml-2" type='text' style={{width:'60px'}} value={(this.state.zoom !== "")? this.state.zoom:this.state.defaultZoom}  disabled/>
                        <input type="hidden" id="google-map-hidden" name={this.state.googleMapFieldData.field_name}  value={JSON.stringify(this.state.mapValue)}/>
                        <MapPicker 
                            defaultLocation={this.state.defaultLocation}
                            zoom={this.state.zoom}
                            style={{height:'400px'}}
                            onChangeLocation={this.handleChangeLocation.bind(this)} 
                            onChangeZoom={this.handleChangeZoom.bind(this)}
                            apiKey='AIzaSyDAaA41Y0O4dm2LIo5d_xyFL3OX5rZ8gEU'
                        />
                    </td>
                </tr>
            </table>
            :
            (this.state.googleMapFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <th><label style={{fontWeight: "bold",marginBottom:"10px"}} for="googlemap">{this.state.googleMapFieldData.field_label}</label><br></br></th>
                <td>
                    <button className="mb-2 map_reset" type="button" onClick={this.handleResetLocation.bind(this)}>Reset Location</button>
                    <label className="mb-2 ml-3">Latitute : </label><input className="mb-2 ml-3" type='text' style={{width:'100px'}} value={(this.state.location.lat !=="")? this.state.location.lat : this.state.defaultLocation.lat} disabled/>
                    <label className="mb-2 ml-3">Longitute : </label><input className="mb-2 ml-3" type='text' style={{width:'100px'}} value={(this.state.location.lng !=="")? this.state.location.lng : this.state.defaultLocation.lng} disabled/>
                    <label className="mb-2 ml-3">Zoom : </label><input className="mb-2 ml-3" type='text' style={{width:'100px'}} value={(this.state.zoom !== "")? this.state.zoom:this.state.defaultZoom}  disabled/>
                    <input type="hidden" id="google-map-hidden" name={this.state.googleMapFieldData.field_name}  value={JSON.stringify(this.state.mapValue)}/>
                    <MapPicker 
                        defaultLocation={this.state.defaultLocation}
                        zoom={this.state.zoom}
                        style={{height:'400px'}}
                        onChangeLocation={this.handleChangeLocation.bind(this)} 
                        onChangeZoom={this.handleChangeZoom.bind(this)}
                        apiKey='AIzaSyDAaA41Y0O4dm2LIo5d_xyFL3OX5rZ8gEU'
                    />
                </td>
            </table>
            :
            (this.state.googleMapFieldData.field_pagetype === "taxonomy") ?
            <div>
                <label style={{fontWeight: "bold",marginBottom:"10px"}} for="googlemap">{this.state.googleMapFieldData.field_label}</label>
                <div className="d-flex">
                    <button className="mb-2 map_reset" type= "button" onClick={this.handleResetLocation.bind(this)}>Reset Location</button>
                    <label className="mb-2 ml-3">Latitute : </label><input className="mb-2 ml-2" type='text' style={{width:'100px'}} value={(this.state.location.lat !=="")? this.state.location.lat : this.state.defaultLocation.lat} disabled/>
                </div>
                <div className="d-flex mt-1">
                    <label className="mb-2">Longitute : </label><input className="mb-2 ml-2" type='text' style={{width:'100px'}} value={(this.state.location.lng !=="")? this.state.location.lng : this.state.defaultLocation.lng} disabled/>
                    <label className="mb-2 ml-3">Zoom : </label><input className="mb-2 ml-2" type='text' style={{width:'100px'}} value={(this.state.zoom !== "")? this.state.zoom:this.state.defaultZoom} disabled/>
                </div>
                <input type="hidden" id="google-map-hidden" name={this.state.googleMapFieldData.field_name}  value={JSON.stringify(this.state.mapValue)}/>
                <MapPicker 
                    defaultLocation={this.state.defaultLocation}
                    zoom={this.state.zoom}
                    style={{height:'400px'}}
                    onChangeLocation={this.handleChangeLocation.bind(this)} 
                    onChangeZoom={this.handleChangeZoom.bind(this)}
                    apiKey='AIzaSyDAaA41Y0O4dm2LIo5d_xyFL3OX5rZ8gEU'
                />
            </div>
            :
            <div>

            </div>
        )
    }
}