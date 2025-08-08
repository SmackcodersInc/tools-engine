import React from 'react';
import { Box, Typography, FormControlLabel, Switch } from '@mui/material';

const LabelledSwitchField = ({ label, checked, onChange, sx }: any) => (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, ...sx }}>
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
);

export default LabelledSwitchField;