import React from 'react';
import { Box, Typography, FormControlLabel, Switch } from '@mui/material';

const LabelledSwitchField = ({ label, checked, onChange, description, sx }: any) => (
    <Box sx={{ display: 'flex', flexDirection: 'column', mb: 2, ...sx }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: description ? 0.5 : 0 }}>
            <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>{label}</Typography>
            {/* This inner Box will ensure the switch aligns with the start of text fields */}
            <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'flex-start', pl: 0.5 }}> {/* Added padding-left for fine-tuning */}
                <FormControlLabel
                    control={
                        <Switch
                            checked={checked}
                            onChange={onChange}
                        />
                    }
                    label=""
                />
            </Box>
        </Box>
        {description && (
            <Typography variant="body2" sx={{ ml: '150px', pl: 2, color: 'text.secondary', fontSize: '0.75rem' }}>
                {description}
            </Typography>
        )}
    </Box>
);

export default LabelledSwitchField;