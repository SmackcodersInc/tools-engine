import React from 'react';
import { Box, Typography } from '@mui/material';
import { MultiSelect } from 'primereact/multiselect';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

const LabelledMultiSelectField = ({
  label,
  value = [],
  onChange,
  options = [],
  sx = {}
}: any) => {
  const isStringOptions = typeof options[0] === 'string';

  // Normalize options to objects for PrimeReact MultiSelect
  const normalizedOptions = isStringOptions
    ? options.map((opt: string) => ({ label: opt, value: opt }))
    : options;

  // Normalize value: PrimeReact MultiSelect works with array of values
  const normalizedValue = Array.isArray(value)
    ? value.map((item: any) => (typeof item === 'object' ? item.value : item))
    : [];

  const handleChange = (e: any) => {
    const selected = e.value; // array of values
    if (isStringOptions) {
      onChange(selected);
    } else {
      // Map back to objects if options are objects
      const selectedObjects = selected.map((val: any) =>
        normalizedOptions.find((opt: any) => opt.value === val) || { label: val, value: val }
      );
      onChange(selectedObjects);
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', mb: 2, ...sx }}>
      <Typography variant="body1" sx={{ mb: 1, fontWeight: 'medium' }}>
        {label}
      </Typography>
      <MultiSelect
        value={normalizedValue}
        onChange={handleChange}
        options={normalizedOptions}
        optionLabel="label"
        optionValue="value"
        display="chip"
        placeholder={`Select ${label}`}
        maxSelectedLabels={10}
        style={{ width: '100%', minHeight: '40px' }}
        className="smack-multiselect"
      />
    </Box>
  );
};

export default LabelledMultiSelectField;
