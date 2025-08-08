import React from 'react';
import {
  Box, Typography, TextField, Autocomplete
} from '@mui/material';

const LabelledAutoCompleteField = ({ label, value, onChange, options, sx }: any) => (
  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, ...sx }}>
    <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>
      {label}
    </Typography>
    <Autocomplete
      fullWidth
      size="small"
      options={options}
      getOptionLabel={(option: any) => option.label || ''}
      value={value || null}
      onChange={(event, newValue) => onChange(newValue)}
      renderInput={(params) => <TextField {...params} />}
      sx={{ flexGrow: 1 }}
    />
  </Box>
);

export default LabelledAutoCompleteField;