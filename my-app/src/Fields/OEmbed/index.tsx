import React, { useEffect, useState } from 'react';
import { ajaxUrl, nonce } from "../../Constant";
import { Box } from '@mui/material';
interface OEmbedProps {
    params: Record<string, any>;
}

const OEmbed: React.FC<OEmbedProps> = ({ params }) => {
    const {
        field_label,
        field_name,
        field_value = '',
        field_required,
        field_required_alert,
        field_instructions,
        embed_width = 640,
        embed_height = 320,
    } = params;

    const [url, setUrl] = useState(field_value);
    const [embedHtml, setEmbedHtml] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        if (!url) {
            setEmbedHtml('');
            return;
        }

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 6000);

        const formData = new FormData();
        formData.append('action', 'smack_get_oembed_link');
        formData.append('embedUrl', url);
        formData.append('embedWidth', embed_width.toString());
        formData.append('embedHeight', embed_height.toString());
        formData.append('securekey', nonce || '');

        fetch(ajaxUrl, {
            method: 'POST',
            body: formData,
            signal: controller.signal,
        })
            .then((res) => res.json())
            .then((data) => {
                console.log('OEmbed Response:', data);

                if (data.embedLink) {
                    setEmbedHtml(data.embedLink);
                    setError('');
                } else {
                    setEmbedHtml('');
                    setError('Could not fetch embed preview. Please check the URL.');
                }
            })

            .catch(() => {
                setEmbedHtml('');
                setError('Could not fetch embed preview. Please check the URL.');
            });

        return () => clearTimeout(timeout);
    }, [url, embed_width, embed_height]);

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
            <div className="tools-engine mb-3" id="oembed">
                <label htmlFor={field_name} style={{ fontWeight: 'bold' }}>
                    {field_label}
                    {field_required && <span style={{ color: 'red' }}> *</span>}
                </label>

                {field_required_alert && (
                    <div
                        style={{
                            borderLeft: '6px solid red',
                            padding: '10px',
                            backgroundColor: '#FDEDEC',
                            color: 'red',
                            marginBottom: '10px',
                        }}
                    >
                        {field_label} is required.
                    </div>
                )}

                {field_instructions && <p style={{ color: 'gray' }}>{field_instructions}</p>}

                <input
                    type="text"
                    name={field_name}
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Paste URL (e.g., YouTube, Twitter, Vimeo)"
                    style={{ width: '100%', padding: '8px', fontSize: '14px', marginBottom: '10px' }}
                />

                <input type="hidden" name={field_name} value={url} />

                {error && <p style={{ color: 'red' }}>{error}</p>}

                <div
                    className="oembed-preview"
                    dangerouslySetInnerHTML={{ __html: embedHtml }}
                    style={{
                        border: '1px solid #ccc',
                        borderRadius: '6px',
                        padding: '10px',
                        background: '#f9f9f9',
                    }}
                />
            </div>
        </Box>
    );
};

export default OEmbed;
