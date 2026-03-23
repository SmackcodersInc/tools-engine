import React from 'react';
import { Box, Typography, TextField } from '@mui/material';

const LabelledTextArea = ({ label, value, onChange, rows = 4, description, sx }: any) => (
  <Box sx={{ display: 'flex', flexDirection: 'column', mb: 2, ...sx }}>
    <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: description ? 0.5 : 0 }}>
      <Typography variant="body1" sx={{ minWidth: '150px', mr: 2, mt: '6px' }}>
        {label}
      </Typography>
      <TextField
        fullWidth
        size="small"
        multiline
        rows={rows}
        value={value}
        onChange={onChange}
        sx={{ flexGrow: 1 }}
      />
    </Box>
    {description && (
      <Typography variant="body2" sx={{ ml: '150px', pl: 2, color: 'text.secondary', fontSize: '0.75rem' }}>
        {description}
      </Typography>
    )}
  </Box>
);

export default LabelledTextArea;