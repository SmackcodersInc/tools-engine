import React, { useState, useEffect } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Typography,
    FormHelperText,
    TextField,
    Button,
    Table,
    TableBody,
    TableRow,
    TableCell,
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
        field_pagetype, // Added field_pagetype to params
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
    const googleMapsApiKey = '';

    const handleReset = () => {
        setLat(initialLat || 0);
        setLng(initialLng || 0);
        setZoom(initialZoom || 10);
    };

    const label = (
        <Typography
            variant="subtitle2"
            fontWeight="bold"
            component="label"
            htmlFor={field_name}
        >
            {formattedLabel}
            {field_required && <span style={{ color: 'red' }}> *</span>}
        </Typography>
    );

    const renderAlert = () =>
        field_required_alert && hasError ? (
            <FormHelperText error>{`${formattedLabel} requires valid latitude and longitude.`}</FormHelperText>
        ) : null;

    const renderInstructions = () =>
        field_instructions ? (
            <FormHelperText sx={{ mt: 0, mb: 1 }}>{field_instructions}</FormHelperText>
        ) : null;

    const googleMapContent = (
        <div className="tools-engine mb-3" id={`google-map-${field_name}`}>
            {renderAlert()}
            {renderInstructions()}
            <FormControl component="fieldset" fullWidth error={hasError} required={!!field_required}>
                <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                    <TextField type="number" value={lat} onChange={e => setLat(parseFloat(e.target.value))} fullWidth />
                    <TextField type="number" value={lng} onChange={e => setLng(parseFloat(e.target.value))} fullWidth />
                    <TextField type="number" value={zoom} onChange={e => setZoom(parseInt(e.target.value))} fullWidth />
                    <Button onClick={handleReset} variant="outlined" color="primary" sx={{ alignSelf: 'center', height: '25px' }}>
                        Reset Location
                    </Button>
                </Box>

                <LoadScript
                    googleMapsApiKey={googleMapsApiKey}
                    loadingElement={
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                alignItems: 'center',
                                height: mapContainerStyle.height,
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                                bgcolor: '#e0e0e0',
                            }}
                        >
                            <Typography variant="body2" color="text.secondary">
                                Loading Map...
                            </Typography>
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
                        onClick={e => {
                            if (e.latLng) {
                                setLat(e.latLng.lat());
                                setLng(e.latLng.lng());
                            }
                        }}
                    >
                        {!isNaN(lat) && !isNaN(lng) && <MarkerF position={center} />}
                    </GoogleMap>
                </LoadScript>
            </FormControl>
        </div>
    );

    switch (field_pagetype) {
        case 'user':
            return (
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>
                                {label}
                            </TableCell>
                            <TableCell>
                                {googleMapContent}
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            );
        case 'taxonomy-edit':
            return (
                <Table>
                    <TableBody>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>
                                {label}
                            </TableCell>
                            <TableCell>
                                {googleMapContent}
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            );
        default:
            return (
                <Box
                    sx={{
                        mb: 3,
                        p: 2,
                        border: '1px solid #e0e0e0',
                        borderRadius: 1,
                        bgcolor: '#fafafa',
                        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
                    }}
                >
                    {label}
                    {googleMapContent}
                </Box>
            );
    }
};

export default GoogleMapField;