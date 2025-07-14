import React, { useState, useEffect } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    FormControlLabel,
    Checkbox,
    Typography,
    FormHelperText,
} from '@mui/material';

interface TrueFalseFieldProps {
    params: Record<string, any>;
}

const TrueFalseField: React.FC<TrueFalseFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value, // Can be boolean or string (e.g., "true", "false", "")
        default_value = false, // Can be boolean
        field_required,
        field_required_alert,
        field_instructions,
        field_message, // Additional message/description for the field
    } = params;

    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'True/False Field');

    // Function to get the initial checked state
    const getInitialCheckedState = (): boolean => {
        // Prioritize field_value if it's explicitly set
        if (field_value !== undefined && field_value !== null && field_value !== '') {
            // Convert string "true" / "false" or actual boolean to boolean
            return String(field_value).toLowerCase() === 'true' || field_value === true;
        }
        // Fallback to default_value
        return default_value === true;
    };

    const [isChecked, setIsChecked] = useState<boolean>(getInitialCheckedState());

    // Update state if params change (e.g., field_value or default_value is updated externally)
    useEffect(() => {
        setIsChecked(getInitialCheckedState());
    }, [field_value, default_value]);

    const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setIsChecked(event.target.checked);
    };

    // Determine if there's an error for styling purposes
    // A true/false field is typically 'required' if it must be checked,
    // but often it means it just needs to be present.
    // For simplicity, we'll consider it an error if required and not checked.
    const hasError = field_required && field_required_alert && !isChecked;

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
                {field_message && ( // Display field_message if present
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {field_message}
                    </Typography>
                )}

                <FormControlLabel
                    control={
                        <Checkbox
                            checked={isChecked}
                            onChange={handleCheckboxChange}
                            name={field_name}
                            value={isChecked ? "true" : "false"} // Store as string "true" or "false"
                            size="small"
                        />
                    }
                    label={<Typography variant="body1">{formattedLabel}</Typography>}
                    sx={{ mb: 1 }} // Add some margin below the checkbox
                />

                {field_required_alert && hasError && (
                    <FormHelperText error>{`${formattedLabel} is required`}</FormHelperText>
                )}
            </FormControl>
        </Box>
    );
};

export default TrueFalseField;
