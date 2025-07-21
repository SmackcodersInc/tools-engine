import { Box } from '@mui/material';
import React, { useState } from 'react';

interface PasswordProps {
    params: Record<string, any>;
}

const Password: React.FC<PasswordProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value = '',
        field_required,
        field_required_alert,
        field_instructions,
        field_placeholder = '',
        field_prepend,
        field_append,
    } = params;

    const [value, setValue] = useState(field_value);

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
            <div className="tools-engine mb-3" id={`password-${field_name}`}>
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
                        type="password"
                        name={field_name}
                        placeholder={field_placeholder}
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        required={!!field_required}
                        style={{
                            padding: '6px 8px',
                            fontSize: '14px',
                            border: '1px solid #ccc',
                            borderRadius: '4px',
                            flex: 1,
                            minWidth: '200px',
                        }}
                    />

                    {field_append && <span>{field_append}</span>}
                </div>
            </div>
        </Box>
    );
};

export default Password;
