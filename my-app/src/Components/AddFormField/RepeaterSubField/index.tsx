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
    instruction?: string;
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
    Repeater: "repeater",
    // Clone: "clone",
    // FlexibleContent: "flexiblecontent"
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

export default function AccordionSubFields({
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
        } else if (key === "label") {
            const slug = value
                .toLowerCase()
                .replace(/\s+/g, "_")
                .replace(/[^\w_]/g, "");

            // Only auto-generate if name is still blank or matches the previous label-derived slug
            const currentName = updated[index].name || "";
            const shouldUpdateName =
                !currentName || currentName === updated[index].label?.toLowerCase().replace(/\s+/g, "_");

            updated[index] = {
                ...updated[index],
                label: value,
                ...(shouldUpdateName && { name: slug }),
                ...(slug && updated[index].type && {
                    field_index: `${updated[index].type}-${Math.random().toString(36).substr(2, 5)}`
                }),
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
        "#2196f3",
        "#4caf50",
        "#ff9800",
        "#9c27b0",
        "#f44336",
    ];
    const borderColor = borderColors[depth % borderColors.length];

    return (
        <Box>
            {localFields.map((field, index) => (
                <Box
                    key={index}
                    sx={{
                        borderLeft: `4px solid ${borderColor}`,
                        borderTop: "1px solid #ddd",
                        borderRight: "1px solid #ddd",
                        borderBottom: "1px solid #ddd",
                        bgcolor: "#fafafa",
                        p: 2,
                        mb: 3,
                    }}
                >
                    <Box mb={2}>
                        <Typography variant="subtitle2" fontWeight="bold" color={borderColor}>
                            Field {index + 1} - Level {depth + 1}
                        </Typography>
                    </Box>

                    {/* Field Type first */}
                    <Box mb={2}>
                        <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                            Field Type
                        </Typography>
                        <Select
                            fullWidth
                            size="small"
                            value={TYPE_TO_DISPLAY_MAP[field.type] || field.type}
                            onChange={(e) => {
                                const selectedLabel = e.target.value;
                                const internalType =
                                    DISPLAY_TO_TYPE_MAP[selectedLabel] || selectedLabel;
                                updateField(index, "type", internalType);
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
                                onChange={(e) => updateField(index, "label", e.target.value)}
                            />
                        </Box>
                        <Box flex={1}>
                            <Typography sx={{ fontWeight: "bold", mb: 1 }}>Name</Typography>
                            <TextField
                                fullWidth
                                size="small"
                                value={field.name || ""}
                                onChange={(e) => updateField(index, "name", e.target.value)}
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
                            value={field.instructions || field.instruction || ""}
                            onChange={(e) => updateField(index, "instructions", e.target.value)}
                        />
                    </Box>

                    {/* FormField (dynamic UI from FIELD_TEMPLATES) */}
                    {FIELD_TEMPLATES[field.type] && (
                        <FormField
                            field={field}
                            index={index}
                            template={FIELD_TEMPLATES[field.type]}
                            updateField={updateField}
                        />
                    )}

                    {/* Repeater: Recursive rendering */}
                    {field.type === "repeater" && (
                        <Box mt={3} ml={4}>
                            <Typography fontWeight="bold" mb={1} color={borderColor}>
                                Sub Fields
                            </Typography>
                            <AccordionSubFields
                                fields={field.subfields || []}
                                onChange={(updated) =>
                                    updateField(index, "subfields", updated)
                                }
                                depth={depth + 1}
                            />
                        </Box>
                    )}

                    {/* Delete Field Button */}
                    <Box display="flex" justifyContent="flex-end" mt={2}>
                        <Button
                            color="error"
                            size="small"
                            startIcon={<DeleteIcon />}
                            onClick={() => deleteField(index)}
                        >
                            Delete Field
                        </Button>
                    </Box>
                </Box>
            ))}

            {/* Add Subfield Button */}
            <Box display="flex" justifyContent="flex-start" mt={2}>
                <Button variant="contained" onClick={addField}>
                    Add Subfield
                </Button>
            </Box>
        </Box>
    );
}
