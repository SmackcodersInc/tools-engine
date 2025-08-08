import React from 'react';
import {
  Box, Typography, FormControl, Select, MenuItem
} from '@mui/material';

const LabelledSelectField = ({ label, value, onChange, options }: any) => (
  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
    <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>{label}</Typography>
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