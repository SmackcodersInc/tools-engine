import React from 'react';
import {
  Box, Typography, FormControl, Select, MenuItem
} from '@mui/material';

const LabelledSelectField = ({ label, value, onChange, options, vertical = false }: any) => (
  <Box sx={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: vertical ? 'flex-start' : 'center', mb: 2 }}>
    <Typography variant="body1" sx={{ minWidth: vertical ? 'auto' : '150px', mr: vertical ? 0 : 2, mb: vertical ? 1 : 0, fontWeight: vertical ? '500' : 'normal' }}>{label}</Typography>
    <FormControl fullWidth size="small" sx={{ flexGrow: 1 }}>
      <Select
        value={value?.value || ''}
        onChange={(e) => {
          const selected = options.find((opt: any) => opt.value === e.target.value);
          onChange(selected);
        }}
      >
        {options.map((option: any) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  </Box>
);

export default LabelledSelectField;