import React, { Component} from 'react';
import { AppContext } from '../../context.js';
import MapPicker from 'react-google-map-picker';
import Geocode from "react-geocode";
export default class GoogleMapComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            defaultLocation:{
                            lat: (JSON.parse(this.props.googleMapFieldParams).field_latitude) !== "" ? parseInt(JSON.parse(this.props.googleMapFieldParams).field_latitude) : 8.719911, 
                            lng: (JSON.parse(this.props.googleMapFieldParams).field_longitude) !== "" ? parseInt(JSON.parse(this.props.googleMapFieldParams).field_longitude): 77.740626
                        }, 
            location:{lat: '', lng: ''}, 
            defaultZoom:  (JSON.parse(this.props.googleMapFieldParams).field_zoom !== "" ) ? parseInt(JSON.parse(this.props.googleMapFieldParams).field_zoom) : 10,
            zoom: (JSON.parse(this.props.googleMapFieldParams).field_zoom !== "" ) ? parseInt(JSON.parse(this.props.googleMapFieldParams).field_zoom) : 10, 
            googleMapFieldData: JSON.parse(this.props.googleMapFieldParams),
            mapValue:["lat","lng","zoom"],
        }   
    }

    componentDidMount() {
        Geocode.setApiKey('AIzaSyDAaA41Y0O4dm2LIo5d_xyFL3OX5rZ8gEU');
        Geocode.setLanguage("en");
        Geocode.setRegion("es");
        Geocode.fromLatLng("48.8583701", "2.2922926").then(
            (response) => {
              const address = response.results[0].formatted_address;
              let city, state, country;
              for (let i = 0; i < response.results[0].address_components.length; i++) {
                for (let j = 0; j < response.results[0].address_components[i].types.length; j++) {
                  switch (response.results[0].address_components[i].types[j]) {
                    case "locality":
                      city = response.results[0].address_components[i].long_name;
                      break;
                    case "administrative_area_level_1":
                      state = response.results[0].address_components[i].long_name;
                      break;
                    case "country":
                      country = response.results[0].address_components[i].long_name;
                      break;
                  }
                }
              }
              console.log(city, state, country);
              console.log(address);
            },
            (error) => {
              console.error(error);
            }
          );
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
        this.setState({location:{lat:this.state.defaultLocation.lat,lng:this.state.defaultLocation.lng}})
        this.setState({defaultLocation: {lat:this.state.defaultLocation.lat,lng:this.state.defaultLocation.lng}});
        this.setState({zoom:this.state.defaultZoom});
        this.setState({mapValue: {"lat":this.state.location.lat,"lng":this.state.location.lng,"zoom":this.state.zoom}})
    }

    render() {
        {console.log("Inside Googlemap Field", this.state.googleMapFieldData)}
             
        return(
            (this.state.googleMapFieldData.field_pagetype === "post") ?
            <div>
                <label style={{fontWeight: "bold",marginBottom:"10px"}} for="googlemap">{this.state.googleMapFieldData.field_label}</label><br></br>
                <button className="mb-2" onClick={this.handleResetLocation.bind(this)}>Reset Location</button>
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
                        <button className="mb-2" onClick={this.handleResetLocation.bind(this)}>Reset Location</button>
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
                    <button className="mb-2" onClick={this.handleResetLocation.bind(this)}>Reset Location</button>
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
                    <button className="mb-2" onClick={this.handleResetLocation.bind(this)}>Reset Location</button>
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