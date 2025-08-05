import React, { useState, useEffect } from 'react';
import {
    Box,
    FormControl,
    FormLabel,
    Typography,
    FormHelperText,
} from '@mui/material';
import Select from 'react-select'; // For the existing content dropdown

interface PostObjectOption {
    label: string;
    value: string; // Assuming value is a string (e.g., post ID or slug)
}

interface PostObjectFieldProps {
    params: Record<string, any>;
}

const PostObjectField: React.FC<PostObjectFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value = [], // Can be single object {label, value} or array of objects [{label, value}]
        field_required,
        field_required_alert,
        field_instructions,
        field_multiple = false, // Boolean
        field_null = false, // Boolean, indicates if null/empty selection is allowed (often handled by react-select's clearable)
        field_params = [], // Array of options: [{label: "Post Title", value: "post-id"}]
        field_pagetype, // "post", "user", "taxonomy", "taxonomy-edit" - used for context, not direct UI rendering here
    } = params;

    // Helper function to format labels consistently
    const formatLabel = (label: string) => {
        return label
            .replace(/_/g, ' ')
            .split(' ')
            .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    };

    const formattedLabel = formatLabel(field_label || field_name || 'Post Object Field');

    // Function to get initial selected value(s) for react-select
    const getInitialSelectedValue = (): PostObjectOption | PostObjectOption[] | null => {
        if (field_multiple) {
            // For multi-select, ensure field_value is an array of options
            if (Array.isArray(field_value) && field_value.length > 0) {
                return field_value.map((v: any) => ({ label: String(v.label), value: String(v.value) }));
            }
            return []; // Return empty array for no selection
        } else {
            // For single select, ensure field_value is a single option or null
            if (Array.isArray(field_value) && field_value.length > 0) {
                const val = field_value[0];
                return val ? { label: String(val.label), value: String(val.value) } : null;
            }
            return null; // Return null for no selection
        }
    };

    const [selectedOption, setSelectedOption] = useState<PostObjectOption | PostObjectOption[] | null>(
        getInitialSelectedValue()
    );

    // Update state if params (especially field_value) change externally
    useEffect(() => {
        setSelectedOption(getInitialSelectedValue());
    }, [field_value, field_multiple, field_params]); // Added field_params as dependency for completeness

    const handleSelectChange = (newValue: any) => {
        // newValue from react-select is already in the correct format (Option | Option[] | null)
        setSelectedOption(newValue);
    };

    // Determine if there's an error for styling purposes
    const hasError = field_required && field_required_alert && (
        (field_multiple && (!selectedOption || (selectedOption as PostObjectOption[]).length === 0)) ||
        (!field_multiple && !selectedOption)
    );

    // Prepare value for the hidden input
    const hiddenInputValue = JSON.stringify(
        field_multiple
            ? (selectedOption as PostObjectOption[] || []).map(opt => ({ label: opt.label, value: opt.value }))
            : (selectedOption ? { label: (selectedOption as PostObjectOption).label, value: (selectedOption as PostObjectOption).value } : null)
    );

    return (
        <Box sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: '4px', bgcolor: '#fafafa' }}>
            <FormLabel
                component="legend"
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

                {/* Hidden input to store the JSON string value for the form submission */}
                <input
                    type="hidden"
                    name={field_name}
                    value={hiddenInputValue}
                />

                <Select
                    onChange={handleSelectChange}
                    options={field_params} // Pass the grouped array directly
                    isMulti={field_multiple}
                    name={field_name}
                    value={selectedOption}
                    className="basic-multi-select"
                    classNamePrefix="select"
                    isClearable={field_null}
                    placeholder="Select..."
                    formatGroupLabel={(group) => (
                        <div style={{ fontWeight: 'bold', fontSize: '90%', color: '#555' }}>
                            {group.label}
                        </div>
                    )}
                />

                {field_required_alert && hasError && (
                    <FormHelperText error>{`${formattedLabel} is required`}</FormHelperText>
                )}
            </FormControl>
        </Box>
    );
};

export default PostObjectField;
