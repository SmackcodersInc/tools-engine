// src/Fields/WYSIWYG.tsx
import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

interface WYSIWYGProps {
    params: Record<string, any>;
}

const WYSIWYG: React.FC<WYSIWYGProps> = ({ params }) => {
    const {
        field_name,
        field_label,
        field_value,
        field_required,
        field_instructions,
        media_buttons
    } = params;

    const [value, setValue] = useState(field_value || '');
    const [isHtmlMode, setHtmlMode] = useState(false);

    const formatLabel = (label: string) =>
        label.replace(/_/g, ' ')
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');

    const formattedLabel = formatLabel(field_label || field_name || 'WYSIWYG Editor');

    const handleMediaUpload = () => {
        alert('Implement media uploader logic here (e.g., WordPress media uploader)');
    };

    const fullToolbar = [
        [{ 'header': [1, 2, 3, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'color': [] }, { 'background': [] }],
        [{ 'list': 'ordered' }, { 'list': 'bullet' }],
        [{ 'indent': '-1' }, { 'indent': '+1' }],
        [{ 'align': [] }],
        ['link', 'image', 'video'],
        ['blockquote', 'code-block'],
        ['clean']
    ];

    return (
        <div style={{
            marginBottom: '24px',
            padding: '16px',
            height: '312px',
            border: '1px solid #e0e0e0',
            borderRadius: '8px',
            backgroundColor: '#fff',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.08)'
        }}>
            <label htmlFor={field_name} style={{
                display: 'block',
                fontWeight: 'bold',
                marginBottom: '8px'
            }}>
                {formattedLabel}
                {field_required && <span style={{ color: 'red', marginLeft: '4px' }}>*</span>}
            </label>

            {/* Toggle for Visual / Text Mode */}
            <div style={{ marginBottom: '8px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <button
                    type="button"
                    onClick={() => setHtmlMode(false)}
                    style={{
                        padding: '4px 8px',
                        border: !isHtmlMode ? '2px solid #007bff' : '1px solid #ccc',
                        background: !isHtmlMode ? '#e6f0ff' : '#fff',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Visual
                </button>
                <button
                    type="button"
                    onClick={() => setHtmlMode(true)}
                    style={{
                        padding: '4px 8px',
                        border: isHtmlMode ? '2px solid #007bff' : '1px solid #ccc',
                        background: isHtmlMode ? '#e6f0ff' : '#fff',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Text
                </button>

                {/* Optional Media Upload Button */}
                {media_buttons && (
                    <button
                        type="button"
                        onClick={handleMediaUpload}
                        style={{
                            marginLeft: 'auto',
                            padding: '4px 8px',
                            border: '1px solid #ccc',
                            borderRadius: '4px',
                            background: '#f1f1f1',
                            cursor: 'pointer'
                        }}
                    >
                        Upload Media
                    </button>
                )}
            </div>

            {isHtmlMode ? (
                <textarea
                    id={field_name}
                    name={field_name}
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    style={{
                        width: '100%',
                        height: '200px',
                        padding: '10px',
                        border: '1px solid #ccc',
                        borderRadius: '4px',
                        fontFamily: 'monospace',
                        fontSize: '14px'
                    }}
                />
            ) : (
                <ReactQuill
                    id={field_name}
                    theme="snow"
                    value={value}
                    onChange={setValue}
                    modules={{ toolbar: fullToolbar }}
                    style={{ height: '200px', marginBottom: '12px' }}
                />
            )}

            {field_instructions && (
                <div style={{ fontSize: '12px', color: '#666' }}>
                    {field_instructions}
                </div>
            )}
        </div>
    );
};

export default WYSIWYG;
