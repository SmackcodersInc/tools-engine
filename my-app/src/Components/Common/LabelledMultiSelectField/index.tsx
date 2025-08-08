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
  const normalizedValue = Array.isArray(value)
    ? value.map((item: any) =>
        typeof item === 'string'
          ? { label: item, value: item }
          : item
      )
    : [];

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, ...sx }}>
      <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>
        {label}
      </Typography>
      <Autocomplete
        multiple
        fullWidth
        size="small"
        options={options}
        getOptionLabel={(option: any) => option.label}
        isOptionEqualToValue={(opt: any, val: any) => opt.value === val.value}
        value={normalizedValue}
        onChange={(event: any, newValue: any) => onChange(newValue)}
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