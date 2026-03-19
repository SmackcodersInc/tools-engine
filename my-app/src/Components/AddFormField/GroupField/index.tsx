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
    manuallyEditedName?: boolean;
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
    Group: "group",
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
        const field = { ...updated[index] };

        if (key === "type") {
            const newDefaults = applyTemplateDefaults(value);
            field.type = value;
            field.label = field.label || "";
            field.name = field.name || "";
            Object.assign(field, newDefaults);
        } else {
            field[key] = value;

            if (key === "label" && !field.manuallyEditedName) {
                const base = value
                    .toLowerCase()
                    .replace(/[^\w\s]/gi, "")
                    .trim()
                    .replace(/\s+/g, "_");

                let unique = base || "field";
                let suffix = 1;
                const usedNames = updated.filter((_, i) => i !== index).map((f) => f.name);
                while (usedNames.includes(unique)) {
                    unique = `${base}_${suffix++}`;
                }
                field.name = unique;
            }

            if (key === "name") {
                field.manuallyEditedName = true;
            }

            if (!field.field_index && field.type) {
                field.field_index = `${field.type}-${Math.random().toString(36).substring(2, 7)}`;
            }
        }

        updated[index] = field;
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

    const borderColors = ["#2196f3", "#4caf50", "#ff9800", "#9c27b0", "#f44336"];
    const borderColor = borderColors[depth % borderColors.length];

    return (
        <Box>
            {localFields.map((field, idx) => (
                <Box key={idx} sx={{ display: "flex", border: "1px solid #ddd", borderRadius: 1, mb: 3, bgcolor: "#f9f9f9" }}>
                    <Box sx={{ width: 6, bgcolor: borderColor, borderRadius: "4px 0 0 4px" }} />
                    <Box sx={{ flex: 1, p: 2 }}>
                        <Typography variant="subtitle2" fontWeight="bold" color={borderColor} mb={2}>
                            Group Field {idx + 1} - Level {depth + 1}
                        </Typography>

                        <Box mb={2}>
                            <Typography sx={{ fontWeight: "bold", mb: 1 }}>Field Type</Typography>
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

                        <Box display="flex" gap={2} mb={3}>
                            <Box flex={1}>
                                <Typography sx={{ fontWeight: "bold", mb: 1 }}>Label</Typography>
                                <TextField
                                    fullWidth
                                    size="small"
                                    value={field.label || ""}
                                    onChange={(e) => updateField(idx, "label", e.target.value)}
                                    sx={{ borderRadius: "8px" }}
                                />
                            </Box>
                            <Box flex={1}>
                                <Typography sx={{ fontWeight: "bold", mb: 1 }}>Name</Typography>
                                <TextField
                                    fullWidth
                                    size="small"
                                    value={field.name || ""}
                                    onChange={(e) => updateField(idx, "name", e.target.value)}
                                    sx={{ borderRadius: "8px" }}
                                    InputProps={{ readOnly: true }}
                                />
                                <Typography variant="caption" color="textSecondary" sx={{ mt: 0.5, display: 'block' }}>
                                    Unique identifier used for API and logic.
                                </Typography>
                            </Box>
                        </Box>

                        <Box mb={2}>
                            <Typography sx={{ fontWeight: "bold", mb: 1 }}>Instructions</Typography>
                            <TextField
                                fullWidth
                                size="small"
                                multiline
                                rows={3}
                                placeholder="Enter instructions for the user..."
                                value={field.instructions || ""}
                                onChange={(e) => updateField(idx, "instructions", e.target.value)}
                            />
                        </Box>

                        {FIELD_TEMPLATES[field.type] && (
                            <FormField
                                field={field}
                                index={idx}
                                template={FIELD_TEMPLATES[field.type]}
                                updateField={updateField}
                            />
                        )}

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

                        <Box display="flex" justifyContent="flex-end" mt={2}>
                            <Button color="error" size="small" startIcon={<DeleteIcon />} onClick={() => deleteField(idx)}>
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
