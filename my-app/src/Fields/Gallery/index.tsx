import { Box } from '@mui/material';
import React, { useEffect, useState, useRef } from 'react';

interface GalleryFieldProps {
  params: Record<string, any>;
}

const GalleryField: React.FC<GalleryFieldProps> = ({ params }) => {
  const {
    field_label,
    field_name,
    field_required,
    field_required_alert,
    field_instructions,
    field_pagetype,
    field_width = '100px',
    field_height = '100px',
    file_types = '',
    image_source = [],
    field_value = [],
  } = params;

  const [imageUrls, setImageUrls] = useState<string[]>(image_source || []);
  const [imageIds, setImageIds] = useState<number[]>(field_value || []);
  const frameRef = useRef<any>(null);

  const openMediaUploader = (e: React.MouseEvent) => {
    e.preventDefault();

    const allowedTypes = file_types.split(',').map((type: string) => type.trim()).filter(Boolean);

    if (frameRef.current) {
      frameRef.current.open();
      return;
    }

    const frame = (window as any).wp.media({
      title: 'Add to Gallery',
      multiple: true,
      library: {
        type: allowedTypes.length ? allowedTypes : 'image',
      },
      button: {
        text: 'Add to Gallery',
      },
    });

    frame.on('select', () => {
      const selection = frame.state().get('selection').toJSON();
      const newUrls = selection.map((img: any) => img.url);
      const newIds = selection.map((img: any) => img.id);

      setImageUrls((prev) => [...prev, ...newUrls]);
      setImageIds((prev) => [...prev, ...newIds]);
    });

    frame.open();
    frameRef.current = frame;
  };

  const removeImage = (index: number) => {
    const newUrls = [...imageUrls];
    const newIds = [...imageIds];
    newUrls.splice(index, 1);
    newIds.splice(index, 1);
    setImageUrls(newUrls);
    setImageIds(newIds);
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
    <div className="tools-engine mb-3" id="gallery">
      <label htmlFor="gallery" style={{ fontWeight: 'bold' }}>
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
            marginBottom: '15px',
          }}
        >
          {field_label} value is required
        </div>
      )}

      {field_instructions && <p style={{ color: 'gray' }}>{field_instructions}</p>}

      <input type="hidden" name={field_name} value={JSON.stringify(imageIds)} />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '10px' }}>
        {imageUrls.map((url, index) => (
          <div
            key={index}
            style={{
              position: 'relative',
              width: field_width,
              height: field_height,
              border: '1px solid #ccc',
              borderRadius: '4px',
              overflow: 'hidden',
            }}
          >
            <img
              src={url}
              alt={`Gallery ${index + 1}`}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <button
              onClick={() => removeImage(index)}
              style={{
                position: 'absolute',
                top: 4,
                right: 4,
                backgroundColor: 'rgba(0,0,0,0.6)',
                color: 'white',
                border: 'none',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                cursor: 'pointer',
                fontSize: '14px',
                lineHeight: '20px',
                textAlign: 'center',
              }}
              title="Remove"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={openMediaUploader}
        style={{
          marginTop: '12px',
          padding: '8px 16px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px',
        }}
      >
        Add Images
      </button>
    </div>
    </Box>
  );
};

export default GalleryField;
