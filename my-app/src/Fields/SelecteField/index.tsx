import React, { useState, useEffect } from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Typography,
  Box,
  FormLabel // Added FormLabel for consistent styling
} from '@mui/material';

interface Option {
  label: string;
  value: string;
}

interface SelectFieldProps {
  params: Record<string, any>;
  fieldType?: string; // Added fieldType to handle different select types if needed later
}

const SelectField: React.FC<SelectFieldProps> = ({ params, fieldType }) => {
  const {
    field_name,
    field_label,
    field_value = [],
    default_value = [],
    field_required,
    field_required_alert,
    field_instructions,
    field_multiple = false,
    field_params = [], // This should contain the options for the select field
  } = params;

  const formatLabel = (label: string) => {
    return label
      .replace(/_/g, ' ')
      .split(' ')
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const formattedLabel = formatLabel(field_label || field_name || 'Select Field');

  // Function to determine initial value based on field_multiple
  const getInitialSelectedValue = (): string | string[] => {
    if (field_multiple) {
      // For multiple select, ensure an array of string values
      if (Array.isArray(field_value) && field_value.length > 0) {
        return field_value.map((v: any) => String(v.value));
      }
      if (Array.isArray(default_value) && default_value.length > 0) {
        return default_value.map((v: any) => String(v.value));
      }
      return []; // Return empty array for multiple select
    } else {
      // For single select, ensure a single string value or empty string
      const val = field_value[0]?.value || default_value[0]?.value;
      // Ensure that if val is null/undefined, it returns an empty string, not null/undefined
      return val != null ? String(val) : ''; // Use != null to catch both null and undefined
    }
  };

  const [selectedValues, setSelectedValues] = useState<string | string[]>(getInitialSelectedValue());

  // Effect to update state if params change
  useEffect(() => {
    setSelectedValues(getInitialSelectedValue());
  }, [field_value, default_value, field_multiple]);

  const handleChange = (event: any) => {
    // MUI Select's onChange event already provides the value in the correct type
    // (string for single, string[] for multiple)
    setSelectedValues(event.target.value);
  };

  // Determine if there's an error for styling purposes
  const hasError = field_required && field_required_alert && (
    (field_multiple && (selectedValues as string[]).length === 0) ||
    (!field_multiple && selectedValues === '')
  );

  return (
    <Box sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: '4px', bgcolor: '#fafafa' }}>
      <FormLabel
        htmlFor={field_name}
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

      <FormControl fullWidth size="small" required={!!field_required} error={hasError}>
        <InputLabel id={`${field_name}-label`}>{formattedLabel}</InputLabel>
        {/* Explicitly type the Select component to resolve the TypeScript error */}
        <Select<string | string[]>
          labelId={`${field_name}-label`}
          id={field_name}
          name={field_name}
          multiple={field_multiple}
          value={selectedValues} // Now this should be correctly typed
          onChange={handleChange}
          label={formattedLabel}
          // Updated renderValue to handle string | string[] parameter type
          renderValue={field_multiple ? (selected: string | string[]) => (selected as string[]).join(', ') : undefined}
        >
          {!field_multiple && (
            <MenuItem value="">
              <em>-- Select --</em>
            </MenuItem>
          )}
          {field_params.map((option: Option, index: number) => (
            <MenuItem key={index} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
        {field_instructions && (
          <FormHelperText>{field_instructions}</FormHelperText>
        )}
        {field_required_alert && hasError && (
          <FormHelperText error>{`${formattedLabel} value is required`}</FormHelperText>
        )}
      </FormControl>
    </Box>
  );
};

export default SelectField;
