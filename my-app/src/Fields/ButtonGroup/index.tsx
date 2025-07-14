import React, { useState, useEffect } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Typography,
    Button,
    FormHelperText,
    Stack, // Using Stack for flexible layout and spacing
} from '@mui/material';

interface Option {
    label: string;
    value: string; // Value derived from label or explicitly provided
    selected?: boolean; // Optional, for initial state from params
}

interface ButtonGroupFieldProps {
    params: Record<string, any>;
}

const ButtonGroupField: React.FC<ButtonGroupFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value = '', // Current selected value (string for single select)
        default_value = '', // Default selected value (string for single select)
        field_required,
        field_required_alert,
        field_instructions,
        field_layout = "false", // "true" for horizontal, "false" for vertical
        field_params = [], // Array of { label: string, selected: boolean }
        default_params = [], // Fallback if field_params is empty
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Button Group Field');

    // Determine the actual options to display
    // Prioritize field_params, then default_params
    const rawOptions = field_params.length > 0 ? field_params : default_params;

    const optionsToDisplay: Option[] = rawOptions.map((p: any) => ({
        label: String(p.label),
        value: String(p.label).toLowerCase(), // Use lowercase label as value
        selected: p.selected,
    }));

    // Function to get initial selected value
    const getInitialSelectedValue = (): string => {
        // Prioritize field_value if explicitly set
        if (field_value) {
            return String(field_value).toLowerCase();
        }
        // Then check default_value
        if (default_value) {
            return String(default_value).toLowerCase();
        }
        // Then check for 'selected: true' in the options list
        const initiallySelectedOption = optionsToDisplay.find(option => option.selected);
        if (initiallySelectedOption) {
            return initiallySelectedOption.value;
        }
        return ''; // No initial selection
    };

    const [selectedValue, setSelectedValue] = useState<string>(getInitialSelectedValue());

    // Update state if params change (e.g., field_value or options list is updated externally)
    useEffect(() => {
        setSelectedValue(getInitialSelectedValue());
    }, [field_value, default_value, field_params, default_params]); // Include all relevant params in dependencies

    const handleButtonClick = (value: string) => {
        setSelectedValue(value);
    };

    const isHorizontalLayout = field_layout === "true";

    // Determine if there's an error for styling purposes
    const hasError = field_required && field_required_alert && selectedValue === '';

    return (
        <Box sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: '4px', bgcolor: '#fafafa' }}>
            <FormLabel
                component="legend" // Use legend for accessibility with FormControl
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

                <Stack
                    direction={isHorizontalLayout ? "row" : "column"}
                    spacing={1} // Space between buttons
                    sx={{ width: '100%' }} // Ensure stack takes full width
                >
                    {optionsToDisplay.map((option) => (
                        <Button
                            key={option.value}
                            variant={selectedValue === option.value ? "contained" : "outlined"}
                            onClick={() => handleButtonClick(option.value)}
                            sx={{
                                textTransform: 'none', // Keep original casing for button labels
                                borderRadius: '8px', // Apply rounded corners to each button
                                flexGrow: isHorizontalLayout ? 1 : 0, // Distribute space horizontally
                                minWidth: 'auto', // Allow buttons to size based on content
                                // Custom styles for a more "button-like" feel
                                backgroundColor: selectedValue === option.value ? '#1976d2' : 'transparent',
                                color: selectedValue === option.value ? '#ffffff' : '#1976d2',
                                borderColor: '#1976d2',
                                '&:hover': {
                                    backgroundColor: selectedValue === option.value ? '#1565c0' : 'rgba(25, 118, 210, 0.04)',
                                    borderColor: '#1565c0',
                                },
                            }}
                        >
                            {option.label}
                        </Button>
                    ))}
                </Stack>

                {field_required_alert && hasError && (
                    <FormHelperText error>{`${formattedLabel} is required`}</FormHelperText>
                )}
            </FormControl>
        </Box>
    );
};

export default ButtonGroupField;
