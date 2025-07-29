import React, { useState } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Typography,
    FormHelperText,
    TextField,
    Button
} from '@mui/material';
import { GoogleMap, LoadScript, MarkerF } from '@react-google-maps/api';

interface GoogleMapFieldProps {
    params: Record<string, any>;
}

const defaultContainerStyle = {
    width: '100%',
    height: '400px',
};

const GoogleMapField: React.FC<GoogleMapFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_instructions,
        field_latitude = '0',
        field_longitude = '0',
        field_zoom = '10',
        field_height = '400',
        field_required,
        field_required_alert,
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Google Map Field');

    const initialLat = parseFloat(field_latitude);
    const initialLng = parseFloat(field_longitude);
    const initialZoom = parseInt(field_zoom, 10);

    const [lat, setLat] = useState<number>(isNaN(initialLat) ? 0 : initialLat);
    const [lng, setLng] = useState<number>(isNaN(initialLng) ? 0 : initialLng);
    const [zoom, setZoom] = useState<number>(isNaN(initialZoom) ? 10 : initialZoom);

    const mapHeight = field_height
        ? (String(field_height).match(/(px|vh|%)$/)
            ? String(field_height)
            : `${parseInt(field_height, 10) || 400}px`)
        : '400px';

    const center = { lat, lng };

    const mapContainerStyle = {
        ...defaultContainerStyle,
        height: mapHeight,
        minHeight: '300px',
    };

    const hasError = field_required && field_required_alert && (isNaN(lat) || isNaN(lng));
    const googleMapsApiKey = ""; // Leave blank to auto-inject if configured

    const handleReset = () => {
        setLat(initialLat || 0);
        setLng(initialLng || 0);
        setZoom(initialZoom || 10);
    };

    return (
        <Box sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: '4px', bgcolor: '#fafafa' }}>
            <FormLabel
                component="legend"
                sx={{ fontWeight: 'bold', display: 'block', marginBottom: '8px', color: 'text.primary' }}
            >
                {formattedLabel}
                {field_required && (
                    <Typography component="span" sx={{ color: 'error.main', ml: 0.5 }}>
                        *
                    </Typography>
                )}
            </FormLabel>

            <FormControl component="fieldset" fullWidth error={hasError} required={!!field_required}>
                {field_instructions && (
                    <FormHelperText sx={{ mt: 0, mb: 1 }}>{field_instructions}</FormHelperText>
                )}

                {/* Input fields */}
                <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                    <TextField
                        // label="Latitude"
                        type="number"
                        value={lat}
                        onChange={(e) => setLat(parseFloat(e.target.value))}
                        fullWidth
                    />
                    <TextField
                        // label="Longitude"
                        type="number"
                        value={lng}
                        onChange={(e) => setLng(parseFloat(e.target.value))}
                        fullWidth
                    />
                    <TextField
                        // label="Zoom"
                        type="number"
                        value={zoom}
                        onChange={(e) => setZoom(parseInt(e.target.value))}
                        fullWidth
                    />
                    <Button onClick={handleReset} variant="outlined" color="primary" sx={{ alignSelf: 'center', height: '25px' }}>
                        Reset Location
                    </Button>
                </Box>

                <LoadScript
                    googleMapsApiKey={googleMapsApiKey}
                    loadingElement={
                        <Box sx={{
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            height: mapContainerStyle.height,
                            border: '1px solid #ccc',
                            borderRadius: '4px',
                            bgcolor: '#e0e0e0'
                        }}>
                            <Typography variant="body2" color="text.secondary">Loading Map...</Typography>
                        </Box>
                    }
                >
                    <GoogleMap
                        mapContainerStyle={mapContainerStyle}
                        center={center}
                        zoom={zoom}
                        options={{
                            disableDefaultUI: false,
                            zoomControl: true,
                            streetViewControl: true,
                            mapTypeControl: true,
                            fullscreenControl: true,
                        }}
                        onZoomChanged={() => {
                            // Optional: capture zoom level if interacting directly with the map
                        }}
                        onClick={(e) => {
                            if (e.latLng) {
                                setLat(e.latLng.lat());
                                setLng(e.latLng.lng());
                            }
                        }}
                    >
                        {!isNaN(lat) && !isNaN(lng) && (
                            <MarkerF position={center} />
                        )}
                    </GoogleMap>
                </LoadScript>

                {field_required_alert && hasError && (
                    <FormHelperText error>{`${formattedLabel} requires valid latitude and longitude.`}</FormHelperText>
                )}
            </FormControl>
        </Box>
    );
};

export default GoogleMapField;
