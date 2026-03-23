import React from 'react';
import { Box, Typography, Autocomplete, Chip, TextField } from '@mui/material';

const LabelledMultiSelectField = ({
  label,
  value = [],
  onChange,
  options = [],
  description,
  sx = {}
}: any) => {
  const isStringOptions = typeof options[0] === 'string';

  // Normalize options to objects for Autocomplete
  const normalizedOptions = isStringOptions
    ? options.map((opt: string) => ({ label: opt, value: opt }))
    : options;

  // Determine the selected option objects based on value
  const selectedOptions = normalizedOptions.filter((opt: any) => {
    return Array.isArray(value) && value.some((v: any) => {
      const vVal = typeof v === 'object' ? v.value : v;
      return vVal === opt.value;
    });
  });

  const handleChange = (_: any, newValue: any[]) => {
    if (isStringOptions) {
      onChange(newValue.map(item => item.value));
    } else {
      // Map back to objects if options are objects to preserve backend format expectations
      const selectedObjects = newValue.map((item: any) =>
        normalizedOptions.find((opt: any) => opt.value === item.value) || item
      );
      onChange(selectedObjects);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', mb: 2, ...sx }}>
      <Typography variant="body1" sx={{ mb: 1, fontWeight: 'medium' }}>
        {label}
      </Typography>
      <Autocomplete
        multiple
        options={normalizedOptions}
        getOptionLabel={(option: any) => {
          if (option.label === option.value) return option.label;
          return `${option.label} (${option.value})`;
        }}
        value={selectedOptions}
        onChange={handleChange}
        isOptionEqualToValue={(option, val) => option.value === val.value}
        renderTags={(selected, getTagProps) =>
          selected.map((option: any, index: number) => (
            <Chip label={option.label} {...getTagProps({ index })} />
          ))
        }
        renderInput={(params) => (
          <TextField
            {...params}
            size="small"
            placeholder={`Select ${label}`}
            fullWidth
          />
        )}
        fullWidth
      />
      {description && (
        <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary', fontSize: '0.75rem' }}>
          {description}
        </Typography>
      )}
    </Box>
  );
};

export default LabelledMultiSelectField;

