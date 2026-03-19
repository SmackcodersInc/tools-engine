import React, { useEffect, useState } from "react";
import {
    Box,
    TextField,
    Select,
    MenuItem,
    Typography,
    Button,
    Card,
    CardContent,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { FIELD_TEMPLATES } from "../../../FieldJson";
import FormField from "../FormField";

// Field type definition
type Field = {
    type: string;
    label: string;
    name: string;
    instructions?: string;
    layoutMeta?: {
        label?: string;
        name?: string;
        layout?: string;
        min?: number;
        max?: number;
    };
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
    FlexibleContent: "flexiblecontent",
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

export default function FlexibleContentFields({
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
    const updateLayoutMeta = (
        index: number,
        key: keyof NonNullable<Field["layoutMeta"]>,
        value: any
    ) => {
        const updated = localFields.map((field, i) => {
            if (i !== index) return field;

            return {
                ...field,
                layoutMeta: {
                    ...(field.layoutMeta ?? {}),
                    [key]: value,
                },
            };
        });

        setLocalFields(updated);
        onChange(updated);
    };


    const updateField = (index: number, key: keyof Field, value: any) => {
        const updated = [...localFields];

        if (key === "type") {
            const newDefaults = applyTemplateDefaults(value);

            updated[index] = {
                ...updated[index],
                type: value,
                label: updated[index].label || "",
                name: updated[index].name || "",
                ...newDefaults,
            };

            // ✅ Keep layoutMeta untouched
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

    const borderColors = ["#2196f3", "#4caf50", "#ff9800", "#9c27b0", "#f44336"];
    const borderColor = borderColors[depth % borderColors.length];

    return (
        <Box>
            {localFields.map((field, idx) => (
                <Card key={idx} sx={{ mb: 3, borderLeft: `4px solid ${borderColor}` }}>
                    <CardContent>
                        <Typography variant="subtitle2" fontWeight="bold" color={borderColor} mb={2}>
                            Flexible Field {idx + 1} - Level {depth + 1}
                        </Typography>

                        {depth === 0 && idx < 3 && (
                            <Card
                                variant="outlined"
                                sx={{ mb: 3, backgroundColor: "#f0f0f0", borderColor: "#ccc" }}
                            >
                                <CardContent>
                                    <Typography fontWeight="bold" color="primary" mb={2}>
                                        Layout Settings for Field {idx + 1}
                                    </Typography>

                                    {/* Layout LABEL and NAME */}
                                    <Box display="flex" gap={2} mb={2}>
                                        <Box flex={1}>
                                            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                                                Layout Labels
                                            </Typography>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                value={field.layoutMeta?.label || ""}
                                                onChange={(e) =>
                                                    updateLayoutMeta(idx, "label", e.target.value)
                                                }
                                            />
                                        </Box>
                                        <Box flex={1}>
                                            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                                                Layout Name
                                            </Typography>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                value={field.layoutMeta?.name || ""}
                                                onChange={(e) =>
                                                    updateLayoutMeta(idx, "name", e.target.value)
                                                }
                                            />
                                        </Box>
                                    </Box>

                                    {/* Layout TYPE */}
                                    <Box mb={2}>
                                        <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                                            Layout Type
                                        </Typography>
                                        <Select
                                            fullWidth
                                            size="small"
                                            value={field.layoutMeta?.layout || ""}
                                            onChange={(e) =>
                                                updateLayoutMeta(idx, "layout", e.target.value)
                                            }
                                        >
                                            <MenuItem value="row">Row</MenuItem>
                                            <MenuItem value="column">Column</MenuItem>
                                            <MenuItem value="grid">Grid</MenuItem>
                                        </Select>
                                    </Box>

                                    {/* Layout MIN and MAX */}
                                    <Box display="flex" gap={2} mb={2}>
                                        <Box flex={1}>
                                            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                                                Layout MIN
                                            </Typography>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                type="number"
                                                value={field.layoutMeta?.min ?? ""}
                                                onChange={(e) =>
                                                    updateLayoutMeta(
                                                        idx,
                                                        "min",
                                                        parseInt(e.target.value) || 0
                                                    )
                                                }
                                            />
                                        </Box>
                                        <Box flex={1}>
                                            <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                                                Layout MAX
                                            </Typography>
                                            <TextField
                                                fullWidth
                                                size="small"
                                                type="number"
                                                value={field.layoutMeta?.max ?? ""}
                                                onChange={(e) =>
                                                    updateLayoutMeta(
                                                        idx,
                                                        "max",
                                                        parseInt(e.target.value) || 0
                                                    )
                                                }
                                            />
                                        </Box>
                                    </Box>
                                </CardContent>
                            </Card>
                        )}


                        {/* Standard Fields */}
                        {/* Subfields inside Layout */}
                        <Box mt={2} ml={depth === 0 ? 4 : 2}>
                            <Typography fontWeight="bold" mb={1} color={borderColor}>
                                {`Sub Fields for Layout ${idx + 1}`}
                            </Typography>

                            {(field.subfields || []).map((subField, subIdx) => (
                                <Card key={subIdx} sx={{ mb: 2, borderLeft: `3px solid ${borderColor}` }}>
                                    <CardContent>
                                        <Box mb={2}>
                                            <Typography sx={{ fontWeight: "bold", mb: 1 }}>Field Type</Typography>
                                            <Select
                                                fullWidth
                                                size="small"
                                                value={TYPE_TO_DISPLAY_MAP[subField.type] || subField.type}
                                                onChange={(e) => {
                                                    const selectedLabel = e.target.value;
                                                    const internalType = DISPLAY_TO_TYPE_MAP[selectedLabel] || selectedLabel;
                                                    const updatedSubfields = [...(field.subfields || [])];
                                                    updatedSubfields[subIdx] = {
                                                        ...updatedSubfields[subIdx],
                                                        type: internalType,
                                                        ...applyTemplateDefaults(internalType),
                                                    };
                                                    updateField(idx, "subfields", updatedSubfields);
                                                }}
                                            >
                                                {Object.keys(DISPLAY_TO_TYPE_MAP).map((label) => (
                                                    <MenuItem key={label} value={label}>
                                                        {label}
                                                    </MenuItem>
                                                ))}
                                            </Select>
                                        </Box>

                                        <Box display="flex" gap={2} mb={2}>
                                            <Box flex={1}>
                                                <Typography sx={{ fontWeight: "bold", mb: 1 }}>Label</Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    value={subField.label || ""}
                                                    onChange={(e) => {
                                                        const updatedSubfields = [...(field.subfields || [])];
                                                        updatedSubfields[subIdx] = {
                                                            ...updatedSubfields[subIdx],
                                                            label: e.target.value,
                                                        };
                                                        updateField(idx, "subfields", updatedSubfields);
                                                    }}
                                                />
                                            </Box>
                                            <Box flex={1}>
                                                <Typography sx={{ fontWeight: "bold", mb: 1 }}>Name</Typography>
                                                <TextField
                                                    fullWidth
                                                    size="small"
                                                    value={subField.name || ""}
                                                    onChange={(e) => {
                                                        const updatedSubfields = [...(field.subfields || [])];
                                                        updatedSubfields[subIdx] = {
                                                            ...updatedSubfields[subIdx],
                                                            name: e.target.value,
                                                        };
                                                        updateField(idx, "subfields", updatedSubfields);
                                                    }}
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
                                                value={subField.instructions || ""}
                                                onChange={(e) => {
                                                    const updatedSubfields = [...(field.subfields || [])];
                                                    updatedSubfields[subIdx] = {
                                                        ...updatedSubfields[subIdx],
                                                        instructions: e.target.value,
                                                    };
                                                    updateField(idx, "subfields", updatedSubfields);
                                                }}
                                            />
                                        </Box>


                                        <Box display="flex" justifyContent="flex-end">
                                            <Button
                                                size="small"
                                                color="error"
                                                startIcon={<DeleteIcon />}
                                                onClick={() => {
                                                    const updatedSubfields = (field.subfields || []).filter((_, i) => i !== subIdx);
                                                    updateField(idx, "subfields", updatedSubfields);
                                                }}
                                            >
                                                Delete Subfield
                                            </Button>
                                        </Box>
                                    </CardContent>
                                </Card>
                            ))}

                            <Button
                                size="small"
                                variant="outlined"
                                onClick={() => {
                                    const newSubfield: Field = { type: "", label: "", name: "" };
                                    const updatedSubfields = [...(field.subfields || []), newSubfield];
                                    updateField(idx, "subfields", updatedSubfields);
                                }}
                            >
                                Add Subfield
                            </Button>
                        </Box>

                        {FIELD_TEMPLATES[field.type] && (
                            <FormField
                                field={field}
                                index={idx}
                                template={FIELD_TEMPLATES[field.type]}
                                updateField={updateField}
                            />
                        )}

                        {field.type === "flexiblecontent" && (
                            <Box mt={3} ml={4}>
                                <Typography fontWeight="bold" mb={1} color={borderColor}>
                                    Nested Flexible Content
                                </Typography>
                                <FlexibleContentFields
                                    fields={field.subfields || []}
                                    onChange={(updated) => updateField(idx, "subfields", updated)}
                                    depth={depth + 1}
                                />
                            </Box>
                        )}

                        <Box display="flex" justifyContent="flex-end" mt={2}>
                            <Button
                                color="error"
                                size="small"
                                startIcon={<DeleteIcon />}
                                onClick={() => deleteField(idx)}
                            >
                                Delete Flexible Field
                            </Button>
                        </Box>
                    </CardContent>
                </Card>
            ))}

            <Box display="flex" justifyContent="flex-start" mt={2}>
                <Button variant="contained" onClick={addField}>
                    Add Flexible Field
                </Button>
            </Box>
        </Box>
    );
}
