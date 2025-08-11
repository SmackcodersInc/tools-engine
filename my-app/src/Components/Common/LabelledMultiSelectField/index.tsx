import React from 'react';
import {
  Box,
  Typography,
  TextField,
  Autocomplete,
  Chip
} from '@mui/material';

const LabelledMultiSelectField = ({
  label,
  value = [],
  onChange,
  options = [],
  sx = {}
}: any) => {
  const isStringOptions = typeof options[0] === "string";

  // Normalize options to objects for Autocomplete
  const normalizedOptions = isStringOptions
    ? options.map((opt: string) => ({ label: opt, value: opt }))
    : options;

  // Normalize value to objects for Autocomplete
  const normalizedValue = Array.isArray(value)
    ? value.map((item: any) =>
        isStringOptions
          ? { label: item, value: item }
          : typeof item === 'string'
          ? { label: item, value: item }
          : item
      )
    : [];

  const handleChange = (event: any, newValue: any[]) => {
    if (isStringOptions) {
      // Return as string array
      onChange(newValue.map(v => v.value));
    } else {
      // Return as object array
      onChange(newValue);
    }
  };

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, ...sx }}>
      <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>
        {label}
      </Typography>
      <Autocomplete
        multiple
        fullWidth
        size="small"
        options={normalizedOptions}
        getOptionLabel={(option: any) => option.label}
        isOptionEqualToValue={(opt: any, val: any) => opt.value === val.value}
        value={normalizedValue}
        onChange={handleChange}
        renderTags={(selected: any[], getTagProps: any) =>
          selected.map((option, index) => {
            const tagProps = getTagProps({ index });
            const { key, ...rest } = tagProps;
            return (
              <Chip
                key={key}
                label={option.label}
                {...rest}
              />
            );
          })
        }
        renderInput={(params) => <TextField {...params} />}
        sx={{ flexGrow: 1 }}
      />
    </Box>
  );
};

export default LabelledMultiSelectField;
