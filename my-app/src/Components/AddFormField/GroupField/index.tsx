import React, { useEffect, useState } from "react";
import {
    Box,
    TextField,
    Select,
    MenuItem,
    Typography,
    Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { FIELD_TEMPLATES } from "../../../FieldJson";
import FormField from "../FormField";

type Field = {
    type: string;
    label: string;
    name: string;
    instructions?: string;
    subfields?: Field[];
    [key: string]: any;
};

const DISPLAY_TO_TYPE_MAP: Record<string, string> = {
    Text: "textfield",
    Textarea: "textarea",
    Wysiwyg: "wysiwyg",
    Number: "number",
    Email: "email",
    Image: "image",
    Gallery: "gallery",
    File: "file",
    oEmbed: "oembed",
    ColorPicker: "colorpicker",
    DateTimePicker: "datetimepicker",
    Range: "range",
    Password: "password",
    Select: "select",
    Checkbox: "checkbox",
    Radio: "radio",
    ButtonGroup: "buttongroup",
    TrueFalse: "truefalse",
    GoogleMap: "googlemap",
    Link: "link",
    PostObject: "postobject",
    Url: "url",
    Relationship: "relationship",
    Taxonomy: "taxonomy",
    User: "user",
    Message: "message",
    // Group: "group",
    // Repeater: "repeater",
    // Clone: "clone",
};

const TYPE_TO_DISPLAY_MAP: Record<string, string> = Object.fromEntries(
    Object.entries(DISPLAY_TO_TYPE_MAP).map(([label, type]) => [type, label])
);

const applyTemplateDefaults = (type: string): Partial<Field> => {
    const template = FIELD_TEMPLATES[type];
    if (!template) return {};
    const defaults: Record<string, any> = {};
    Object.entries(template).forEach(([key, cfg]: any) => {
        if (["type", "label", "name"].includes(key)) return;
        if (cfg.default !== undefined) {
            defaults[key] = cfg.default;
        }
    });
    return defaults;
};

export default function AccordionGroupFields({
    fields,
    onChange,
    depth = 0,
}: {
    fields: Field[];
    onChange: (updated: Field[]) => void;
    depth?: number;
}) {
    const [localFields, setLocalFields] = useState(fields);

    useEffect(() => {
        setLocalFields(fields);
    }, [fields]);

    const updateField = (index: number, key: keyof Field, value: any) => {
        const updated = [...localFields];
        if (key === "type") {
            const newDefaults = applyTemplateDefaults(value);
            updated[index] = {
                type: value,
                label: updated[index].label || "",
                name: updated[index].name || "",
                ...newDefaults,
            };
        } else {
            updated[index] = { ...updated[index], [key]: value };
        }
        setLocalFields(updated);
        onChange(updated);
    };

    const addField = () => {
        const updated = [...localFields, { type: "", label: "", name: "" }];
        setLocalFields(updated);
        onChange(updated);
    };

    const deleteField = (index: number) => {
        const updated = localFields.filter((_, i) => i !== index);
        setLocalFields(updated);
        onChange(updated);
    };

    const borderColors = [
        "#2196f3", // Blue
        "#4caf50", // Green
        "#ff9800", // Orange
        "#9c27b0", // Purple
        "#f44336", // Red
    ];
    const borderColor = borderColors[depth % borderColors.length];

    return (
        <Box>
            {localFields.map((field, idx) => (
                <Box
                    key={idx}
                    sx={{
                        display: "flex",
                        border: "1px solid #ddd",
                        borderRadius: 1,
                        mb: 3,
                        bgcolor: "#f9f9f9",
                    }}
                >
                    {/* Left Color Strip */}
                    <Box sx={{ width: 6, bgcolor: borderColor, borderRadius: "4px 0 0 4px" }} />

                    {/* Content */}
                    <Box sx={{ flex: 1, p: 2 }}>
                        <Typography variant="subtitle2" fontWeight="bold" color={borderColor} mb={2}>
                            Group Field {idx + 1} - Level {depth + 1}
                        </Typography>

                        {/* Field Type */}
                        <Box display="flex" alignItems="center" mb={2}>
                            <Typography sx={{ width: 160, fontWeight: "bold" }}>Field Type</Typography>
                            <Select
                                fullWidth
                                size="small"
                                value={TYPE_TO_DISPLAY_MAP[field.type] || field.type}
                                onChange={(e) => {
                                    const selectedLabel = e.target.value;
                                    const internalType = DISPLAY_TO_TYPE_MAP[selectedLabel] || selectedLabel;
                                    updateField(idx, "type", internalType);
                                }}
                            >
                                {Object.keys(DISPLAY_TO_TYPE_MAP).map((label) => (
                                    <MenuItem key={label} value={label}>
                                        {label}
                                    </MenuItem>
                                ))}
                            </Select>
                        </Box>

                        {/* Label & Name */}
                        {["label", "name"].map((key) => (
                            <Box key={key} display="flex" alignItems="center" mb={2}>
                                <Typography sx={{ width: 160, fontWeight: "bold" }}>
                                    {key.charAt(0).toUpperCase() + key.slice(1)}
                                </Typography>
                                <TextField
                                    fullWidth
                                    size="small"
                                    value={field[key] || ""}
                                    onChange={(e) => updateField(idx, key as keyof Field, e.target.value)}
                                />
                            </Box>
                        ))}

                        {/* Instructions */}
                        <Box display="flex" alignItems="flex-start" mb={2}>
                            <Typography sx={{ width: 160, fontWeight: "bold", mt: 1 }}>Instructions</Typography>
                            <TextField
                                fullWidth
                                size="small"
                                multiline
                                rows={3}
                                value={field.instructions || ""}
                                onChange={(e) => updateField(idx, "instructions", e.target.value)}
                            />
                        </Box>

                        {/* Dynamic Options */}
                        {FIELD_TEMPLATES[field.type] && (
                            <FormField
                                field={field}
                                index={idx}
                                template={FIELD_TEMPLATES[field.type]}
                                updateField={updateField}
                            />
                        )}

                        {/* Nested Groups */}
                        {field.type === "group" && (
                            <Box mt={3} ml={4}>
                                <Typography fontWeight="bold" mb={1} color={borderColor}>
                                    Nested Group Subfields
                                </Typography>
                                <AccordionGroupFields
                                    fields={field.subfields || []}
                                    onChange={(updated) => updateField(idx, "subfields", updated)}
                                    depth={depth + 1}
                                />
                            </Box>
                        )}

                        {/* Delete Button */}
                        <Box display="flex" justifyContent="flex-end" mt={2}>
                            <Button
                                color="error"
                                size="small"
                                startIcon={<DeleteIcon />}
                                onClick={() => deleteField(idx)}
                            >
                                Delete Group Field
                            </Button>
                        </Box>
                    </Box>
                </Box>
            ))}

            <Box display="flex" justifyContent="flex-start" mt={2}>
                <Button variant="contained" onClick={addField}>
                    Add Group Field
                </Button>
            </Box>
        </Box>
    );
}
