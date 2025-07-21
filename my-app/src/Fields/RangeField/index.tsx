import { Box } from '@mui/material';
import React, { useState } from 'react';

interface RangeFieldProps {
    params: Record<string, any>;
}

const RangeField: React.FC<RangeFieldProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value,
        default_value,
        field_required,
        field_required_alert,
        field_instructions,
        field_placeholder,
        field_prepend,
        field_append,
        field_min = 0,
        field_max = 100,
        field_stepsize = 1,
    } = params;

    const initialValue = field_value || default_value || field_min;
    const [value, setValue] = useState(initialValue);

    return (
        <Box
            sx={{
                mb: 3,
                p: 2,
                border: '1px solid #e0e0e0',
                borderRadius: 1,
                bgcolor: '#fafafa',
                boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
            }}
        >
        <div className="tools-engine mb-3" id={`range-${field_name}`}>
            <label htmlFor={field_name} style={{ fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>
                {field_label}
                {field_required && <span style={{ color: 'red' }}> *</span>}
            </label>

            {field_required_alert && (
                <div
                    style={{
                        borderLeft: '4px solid red',
                        padding: '6px',
                        backgroundColor: '#fdecea',
                        color: 'red',
                        fontSize: '13px',
                        marginBottom: '8px',
                    }}
                >
                    {field_label} value is required
                </div>
            )}

            {field_instructions && (
                <p style={{ color: '#666', fontSize: '13px', marginBottom: '4px' }}>{field_instructions}</p>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {field_prepend && <span>{field_prepend}</span>}
                <input
                    type="range"
                    name={field_name}
                    min={field_min}
                    max={field_max}
                    step={field_stepsize}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
                {field_append && <span>{field_append}</span>}
                <span style={{ fontSize: '13px', marginLeft: '8px' }}>{value}</span>
            </div>
        </div>
        </Box>
    );
};

export default RangeField;
