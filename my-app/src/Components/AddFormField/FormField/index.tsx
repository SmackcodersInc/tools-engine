import React, { useState } from "react";
import {
    Box,
    Typography,
    Select,
    MenuItem,
    TextField,
    FormControl,
    RadioGroup,
    FormControlLabel,
    Radio,
    Switch,
    Checkbox,
    Autocomplete,
    Chip
} from "@mui/material";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { Tooltip } from "@mui/material";


interface Field {
    type: string;
    label: string;
    name: string;
    [key: string]: any;

}

interface Props {
    field: Field;
    index: number;
    template: any;
    updateField: (index: number, key: keyof Field, value: any) => void;
    // taxonomy:any
}


const normalizeOptions = (options: any[]): { label: string; value: any }[] =>
    options.map((opt) =>
        typeof opt === "string" ? { label: opt, value: opt } : opt
    );

const renderDropdown = (key: string, cfg: any, value: any, update: any) => (
    <Box key={key} display="flex" alignItems="center" mb={3}>
        <Typography sx={{ width: 160, fontWeight: "bold" }}>{cfg.label || key}</Typography>
        <Select
            fullWidth
            size="small"
            displayEmpty
            value={value || ""}
            onChange={(e) => update(e.target.value)}
        >
            {cfg.default && <MenuItem value="">{cfg.default}</MenuItem>}
            {normalizeOptions(cfg.options || []).map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                </MenuItem>
            ))}
        </Select>
    </Box>
);

const renderMultiSelect = (
    key: string,
    cfg: any,
    value: string[], // value should be an array of strings
    update: (val: string[]) => void
) => {
    // Ensure options are in a consistent format for Autocomplete
    const options = (cfg.options || []).map((opt: any) =>
        typeof opt === 'string' ? opt : opt.value
    );

    return (
        <Box key={key} display="flex" alignItems="center" mb={3}>
            <Typography sx={{ width: 160, fontWeight: 'bold' }}>{cfg.label || key}</Typography>
            <Autocomplete
                multiple
                options={options}
                value={value || []} // Ensure value is an array
                onChange={(_, newValue) => update(newValue)}
                renderTags={(selected, getTagProps) =>
                    selected.map((option: string, index: number) => (
                        <Chip
                            label={option}
                            {...getTagProps({ index })} // This already provides the 'key' prop
                        />
                    ))
                }
                renderInput={(params) => (
                    <TextField
                        {...params}
                        size="small"
                        placeholder={cfg.placeholder || 'Select options'}
                        fullWidth
                    />
                )}
                fullWidth
            />
        </Box>
    );
};
const renderRadio = (key: string, cfg: any, value: any, update: any) => (
    <Box key={key} display="flex" alignItems="center" mb={3}>
        <Typography sx={{ width: 160, fontWeight: "bold" }}>
            {cfg.label || key}
        </Typography>
        <FormControl component="fieldset">
            <RadioGroup
                row
                name={key}
                value={value || cfg.default || ""}
                onChange={(e) => update(e.target.value)}
            >
                {normalizeOptions(cfg.options || []).map((opt) => (
                    <Box key={opt.value} display="flex" alignItems="center" mr={2}>
                        <FormControlLabel
                            value={opt.value}
                            control={<Radio size="small" />}
                            label={opt.label}
                        />
                        {cfg.tooltips?.[opt.value] && (
                            <Tooltip title={cfg.tooltips[opt.value]} arrow>
                                <InfoOutlinedIcon fontSize="small" color="action" sx={{ ml: -1 }} />
                            </Tooltip>
                        )}
                    </Box>
                ))}
            </RadioGroup>
        </FormControl>
    </Box>
);

const renderNumber = (key: string, cfg: any, value: any, update: any) => (
    <Box key={key} display="flex" alignItems="center" mb={3}>
        <Typography sx={{ width: 160, fontWeight: "bold" }}>{cfg.label || key}</Typography>
        <Box display="flex" alignItems="center" width="100%">
            <TextField
                type="number"
                fullWidth
                size="small"
                value={value || cfg.default || ""}
                inputProps={{
                    min: cfg.min,
                    max: cfg.max,
                    step: cfg.step || 1,
                }}
                onChange={(e) => update(e.target.value)}
            />
            <Typography sx={{ ml: 1, whiteSpace: "nowrap" }}>
                {cfg.unit || ""}
            </Typography>
        </Box>
    </Box>
);


const renderToggle = (key: string, cfg: any, value: any, update: any) => (
    <Box key={key} display="flex" alignItems="center" mb={3}>
        <Typography sx={{ width: 160, fontWeight: "bold" }}>{cfg.label || key}</Typography>
        <FormControlLabel
            control={<Switch size="small" checked={!!value} onChange={(e) => update(e.target.checked)} />}
            label={value ? "Yes" : "No"}
        />
    </Box>
);


const renderTextArea = (key: string, cfg: any, value: any, update: any) => (
    <Box key={key} display="flex" alignItems="center" mb={3}>
        <Typography sx={{ width: 160, fontWeight: "bold", pt: 1 }}>
            {cfg.label || key}
        </Typography>
        <Box display="flex" alignItems="center" width="100%">
            <TextField
                fullWidth
                size="small"
                multiline
                rows={3}
                placeholder={cfg.placeholder || ""}
                value={value || ""}
                onChange={(e) => update(e.target.value)}
            />
        </Box>
    </Box>
);
const renderCheckbox = (key: string, cfg: any, value: any, update: any) => (
    <Box key={key} display="flex" alignItems="center" mb={3}>
        <Typography sx={{ width: 160, fontWeight: "bold" }}>{cfg.label || key}</Typography>
        <FormControlLabel
            control={
                <Checkbox
                    size="small"
                    checked={!!value}
                    onChange={(e) => update(e.target.checked)}
                />
            }
            label=""
        />
    </Box>
);

const FormField: React.FC<Props> = ({ field, index, template, updateField }) => {
    if (!template) return null;

    const excluded = ["type", "label", "name", "options", "default"];

    return (
        <>
            {Object.entries(template)
                .filter(([key]) => !excluded.includes(key))
                .map(([key, cfg]: [string, any]) => {
                    const value = field[key];
                    const update = (val: any) => updateField(index, key as keyof Field, val);

                    switch (cfg.type) {
                        case "dropdown": return renderDropdown(key, cfg, value, update);
                        case "radio": return renderRadio(key, cfg, value, update);
                        case "number": return renderNumber(key, cfg, value, update);
                        case "toogle": return renderToggle(key, cfg, value, update);
                        case "textarea": return renderTextArea(key, cfg, value, update);
                        case "checkbox": return renderCheckbox(key, cfg, value, update);
                        case "multiselect": return renderMultiSelect(key, cfg, value, update);
                        default:
                            return (
                                <Box key={key} display="flex" alignItems="center" mb={3}>
                                    <Typography sx={{ width: 160, fontWeight: "bold" }}>{cfg.label || key}</Typography>
                                    <TextField
                                        fullWidth
                                        size="small"
                                        placeholder={cfg.placeholder || ""}
                                        value={value || ""}
                                        onChange={(e) => update(e.target.value)}
                                    />
                                </Box>
                            );
                    }
                })}
        </>
    );
};

export default FormField;
