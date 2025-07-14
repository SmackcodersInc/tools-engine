import React, { useState, useEffect } from 'react';
import {
    FormControl,
    FormLabel,
    RadioGroup,
    FormControlLabel,
    Radio,
    FormHelperText,
    Typography,
    Box,
    TextField, // For adding new options
    Button,    // For adding new options
} from '@mui/material';

interface Option {
    label: string;
    value: string;
}

interface RadioButtonFieldProps {
    params: Record<string, any>;
}

const RadioButtonField: React.FC<RadioButtonFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value = '', // Expected as a single string for radio
        default_value = '', // Expected as a single string for radio
        field_required,
        field_required_alert,
        field_instructions,
        field_params = [], // Expected as string[], e.g., ["Option1", "Option2"]
        field_layout = "false", // "true" for horizontal, "false" for vertical (string boolean)
        create_options = false, // Whether to allow adding new options
        // 'checked' parameter seems to be a general default, but field_value/default_value are more specific
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Radio Button Field');

    // Parse field_params into a consistent Option[] format
    const parseFieldParams = (rawParams: string[]): Option[] => {
        return rawParams.map(param => {
            const trimmedParam = param.trim();
            return { label: trimmedParam, value: trimmedParam.toLowerCase() };
        }).filter(option => option.label !== ''); // Filter out empty strings
    };

    // State to hold the dynamically modifiable list of options
    const [dynamicOptions, setDynamicOptions] = useState<Option[]>([]);

    // Effect to initialize dynamicOptions from field_params
    useEffect(() => {
        setDynamicOptions(parseFieldParams(field_params));
    }, [field_params]);

    // Function to get initial selected value
    const getInitialSelectedValue = (): string => {
        // Prioritize field_value, then default_value, then 'checked' if it maps to an option
        const initialVal = field_value || default_value;
        if (initialVal) {
            return String(initialVal).toLowerCase();
        }
        // If 'checked' param exists and is 'Yes', and there are options, pick the first one as default
        // This is a common fallback if no specific value is provided
        // However, it's generally better to rely on field_value/default_value for explicit selection
        // if (params.checked === 'Yes' && dynamicOptions.length > 0) {
        //     return dynamicOptions[0].value;
        // }
        return ''; // No initial selection
    };

    const [selectedValue, setSelectedValue] = useState<string>(getInitialSelectedValue());

    // Update internal state if field_value or default_value changes from outside
    useEffect(() => {
        setSelectedValue(getInitialSelectedValue());
    }, [field_value, default_value, dynamicOptions]); // Add dynamicOptions to dependency array

    const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSelectedValue(event.target.value);
    };

    // State for the new option text field
    const [newOptionText, setNewOptionText] = useState<string>('');

    const handleAddOption = () => {
        if (newOptionText.trim()) {
            const newOption: Option = {
                label: newOptionText.trim(),
                value: newOptionText.trim().toLowerCase(),
            };
            setDynamicOptions(prev => [...prev, newOption]);
            // Optionally, select the newly added option
            // setSelectedValue(newOption.value);
            setNewOptionText(''); // Clear the input field
        }
    };

    // Determine if there's an error for styling purposes
    const hasError = field_required && field_required_alert && selectedValue === '';

    const isHorizontalLayout = field_layout === "true";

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

                <RadioGroup
                    row={isHorizontalLayout}
                    name={field_name}
                    value={selectedValue}
                    onChange={handleRadioChange}
                >
                    {dynamicOptions.map((option, index) => (
                        <FormControlLabel
                            key={option.value} // Use option.value as key for stability
                            value={option.value}
                            control={<Radio size="small" />}
                            label={<Typography variant="body2">{option.label}</Typography>}
                            sx={{ mb: isHorizontalLayout ? 0 : 1 }}
                        />
                    ))}
                </RadioGroup>

                {field_required_alert && hasError && (
                    <FormHelperText error>{`${formattedLabel} is required`}</FormHelperText>
                )}

                {create_options && ( // Conditionally render add option section
                    <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 1 }}>
                        <TextField
                            label="Add New Option"
                            variant="outlined"
                            size="small"
                            fullWidth
                            value={newOptionText}
                            onChange={(e) => setNewOptionText(e.target.value)}
                            onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                    handleAddOption();
                                    e.preventDefault(); // Prevent form submission
                                }
                            }}
                        />
                        <Button
                            variant="contained"
                            onClick={handleAddOption}
                            disabled={!newOptionText.trim()} // Disable if text field is empty
                            sx={{
                                backgroundColor: '#1976d2', // Primary blue
                                '&:hover': {
                                    backgroundColor: '#1565c0', // Darker blue on hover
                                },
                                borderRadius: '8px', // Rounded corners
                                boxShadow: '0 3px 5px 2px rgba(25, 118, 210, .3)', // Subtle shadow
                                textTransform: 'none', // Keep original casing
                                minWidth: 'auto', // Allow button to shrink
                                padding: '8px 16px', // Adjust padding
                            }}
                        >
                            Add
                        </Button>
                    </Box>
                )}
            </FormControl>
        </Box>
    );
};

export default RadioButtonField;
