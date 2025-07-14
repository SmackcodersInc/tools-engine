import React, { useState, useEffect, useRef } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Typography,
    FormHelperText,
} from '@mui/material';
import { GoogleMap, LoadScript, MarkerF } from '@react-google-maps/api';

interface GoogleMapFieldProps {
    params: Record<string, any>;
}

// Default container style for the map, will be overridden by field_height if provided
const defaultContainerStyle = {
    width: '100%',
    height: '400px'
};

const GoogleMapField: React.FC<GoogleMapFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_instructions,
        field_latitude = '0',
        field_longitude = '0',
        field_zoom = '10', // Default zoom level
        field_height = '400', // Default height in pixels
        field_required,
        field_required_alert,
    } = params;

    // Helper function to format labels consistently
    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Google Map Field');

    // Parse latitude, longitude, zoom, and height from string parameters to numbers
    const lat = parseFloat(field_latitude);
    const lng = parseFloat(field_longitude);
    // Cap zoom to a reasonable maximum for Google Maps (typically 21 or 22) to prevent issues
    const zoom = Math.min(parseInt(field_zoom, 10), 20); // Capping at 20 for practical display

    // Determine the map height. It can be a number (interpreted as pixels) or a string (e.g., "50vh", "50%").
    // If it's just a number, we append 'px'.
    const mapHeight = String(field_height).endsWith('px') || String(field_height).endsWith('vh') || String(field_height).endsWith('%')
        ? String(field_height)
        : `${parseInt(field_height, 10)}px`;

    // Define the map's center coordinates
    const center = {
        lat: isNaN(lat) ? 0 : lat, // Default to 0 if latitude is not a valid number
        lng: isNaN(lng) ? 0 : lng  // Default to 0 if longitude is not a valid number
    };

    // Apply the determined height to the map container style
    const mapContainerStyle = {
        ...defaultContainerStyle,
        height: mapHeight
    };

    // Google Maps API key. In a real application, this should be loaded securely
    // (e.g., from an environment variable). For the Canvas environment, it might
    // be automatically injected if left empty.
    const googleMapsApiKey = ""; // Leave empty for Canvas to inject if configured

    // Determine if there's an error for styling purposes.
    // For a map, an error might indicate invalid coordinates if the field is required.
    const hasError = field_required && field_required_alert && (isNaN(lat) || isNaN(lng));

    return (
        <Box sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: '4px', bgcolor: '#fafafa' }}>
            <FormLabel
                component="legend" // Use 'legend' for accessibility with FormControl
                sx={{
                    fontWeight: 'bold',
                    display: 'block',
                    marginBottom: '8px',
                    color: 'text.primary',
                }}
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

                {/* LoadScript handles loading the Google Maps API asynchronously */}
                <LoadScript
                    googleMapsApiKey={googleMapsApiKey}
                    // Display a loading message while the script is being loaded
                    loadingElement={
                        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: mapContainerStyle.height, border: '1px solid #ccc', borderRadius: '4px', bgcolor: '#e0e0e0' }}>
                            <Typography variant="body2" color="text.secondary">Loading Map...</Typography>
                        </Box>
                    }
                // Optional: Add an onError prop for more robust error handling in production
                // onError={(error) => console.error("Google Maps Load Error:", error)}
                >
                    <GoogleMap
                        mapContainerStyle={mapContainerStyle} // Apply dynamic height here
                        center={center} // Set the initial center of the map
                        zoom={zoom}     // Set the initial zoom level
                        // Optional: Configure map options for UI controls, gestures, etc.
                        options={{
                            disableDefaultUI: false, // Enable/disable default UI controls (e.g., zoom, street view)
                            zoomControl: true,
                            streetViewControl: true,
                            mapTypeControl: true,
                            fullscreenControl: true,
                            // gestureHandling: 'greedy', // 'greedy' allows full pan/zoom with one finger, 'cooperative' requires two fingers for pan/zoom
                        }}
                    >
                        {/* Render a marker at the specified center coordinates if they are valid */}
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
