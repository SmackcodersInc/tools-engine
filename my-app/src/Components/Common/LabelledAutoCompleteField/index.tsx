import React from 'react';
import {
  Box, Typography, TextField, Autocomplete
} from '@mui/material';

const LabelledAutoCompleteField = ({ label, value, onChange, options, description, sx, vertical = false }: any) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', mb: 2, ...sx }}>
    <Box sx={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: vertical ? 'flex-start' : 'center', mb: description ? 0.5 : 0 }}>
      <Typography variant="body1" sx={{ minWidth: vertical ? 'auto' : '150px', mr: vertical ? 0 : 2, mb: vertical ? 1 : 0, fontWeight: vertical ? '500' : 'normal' }}>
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
    {description && (
      <Typography variant="body2" sx={{ ml: (vertical ? 0 : '150px'), pl: (vertical ? 0 : 2), color: 'text.secondary', fontSize: '0.75rem' }}>
        {description}
      </Typography>
    )}
  </Box>
);

export default LabelledAutoCompleteField;