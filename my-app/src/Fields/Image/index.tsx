import { Box } from '@mui/material';
import React, { useState, useRef, useEffect } from 'react';

interface ImageFieldProps {
    params: Record<string, any>;
}

const ImageField: React.FC<ImageFieldProps> = ({ params }) => {
    const {
        field_label,
        field_name,
        field_url = '',
        field_id = '',
        field_required,
        field_required_alert,
        field_instructions,
        field_width = '150px',
        field_height = '150px',
        file_types = '',
    } = params;

    const [imageUrl, setImageUrl] = useState<string>(field_url);
    const [imageId, setImageId] = useState<string | number>(field_id);
    const frameRef = useRef<any>(null);

    const openMediaFrame = (e: React.MouseEvent) => {
        e.preventDefault();

        const allowedTypes = file_types.split(',').map((type: string) => type.trim()).filter(Boolean);

        if (frameRef.current) {
            frameRef.current.open();
            return;
        }

        const frame = (window as any).wp.media({
            title: 'Select Image',
            multiple: false,
            library: {
                type: allowedTypes.length > 0 ? allowedTypes : 'image',
            },
            button: {
                text: 'Use this image',
            },
        });

        frame.on('select', () => {
            const attachment = frame.state().get('selection').first().toJSON();

            // Validate file type if needed
            if (allowedTypes.length && !allowedTypes.includes(attachment.mime)) {
                alert(`Only these file types are allowed: ${allowedTypes.join(', ')}`);
                return;
            }

            setImageUrl(attachment.url);
            setImageId(attachment.id);
        });

        frame.open();
        frameRef.current = frame;
    };

    const handleRemove = () => {
        setImageUrl('');
        setImageId('');
    };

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
            <div className="tools-engine mb-3" id="image" style={{ marginTop: '20px' }}>
                <label htmlFor="image" style={{ fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
                    {field_label}
                    {field_required && <span style={{ color: 'red' }}> *</span>}
                </label>

                {field_required_alert && (
                    <div style={{
                        borderLeft: '6px solid red',
                        padding: '10px',
                        backgroundColor: '#FDEDEC',
                        color: 'red',
                        marginBottom: '15px'
                    }}>
                        {field_label} value is required
                    </div>
                )}

                {field_instructions && (
                    <p style={{ color: 'gray', marginBottom: '12px', marginTop: '5px' }}>{field_instructions}</p>
                )}

                <input type="hidden" name={field_name} value={imageId} />

                {imageUrl ? (
                    <div style={{ marginTop: '10px' }}>
                        <img
                            src={imageUrl}
                            alt="Preview"
                            style={{
                                width: field_width,
                                height: field_height,
                                objectFit: 'cover',
                                borderRadius: '6px',
                                border: '1px solid #ccc',
                                display: 'block',
                                marginBottom: '12px'
                            }}
                        />
                        <div>
                            <button
                                type="button"
                                onClick={handleRemove}
                                style={{
                                    padding: '8px 12px',
                                    backgroundColor: '#dc3545',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    cursor: 'pointer',
                                    fontSize: '14px'
                                }}
                            >
                                Remove Image
                            </button>
                        </div>
                    </div>
                ) : (
                    <div style={{ marginTop: '10px' }}>
                        <button
                            type="button"
                            onClick={openMediaFrame}
                            style={{
                                padding: '8px 16px',
                                backgroundColor: '#007bff',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer',
                                fontSize: '14px'
                            }}
                        >
                            Upload Image
                        </button>
                    </div>
                )}
            </div>
        </Box>
    );

};

export default ImageField;
