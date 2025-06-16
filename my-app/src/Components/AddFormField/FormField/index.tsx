import React from "react";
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
}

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
            {(cfg.options || []).map((opt: string) => (
                <MenuItem key={opt} value={opt}>{opt}</MenuItem>
            ))}
        </Select>
    </Box>
);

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
                {(cfg.options || []).map((opt: string) => (
                    <Box key={opt} display="flex" alignItems="center" mr={2}>
                        <FormControlLabel
                            value={opt}
                            control={<Radio size="small" />}
                            label={opt}
                        />
                        {cfg.tooltips?.[opt] && (
                            <Tooltip title={cfg.tooltips[opt]} arrow>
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

const renderDualDropdown = (key: string, cfg: any, value: any, update: any) => (
    <Box key={key} display="flex" alignItems="center" mb={3}>
        <Typography sx={{ width: 120, fontWeight: "bold", mr: 2 }}>{cfg.label}</Typography>
        <Select
            size="small"
            value={value?.left || cfg.leftDropdown.default || ""}
            onChange={(e) => update({ ...value, left: e.target.value })}
            sx={{ minWidth: 120, mr: 1 }}
        >
            {(cfg.leftDropdown.options || []).map((opt: string) => (
                <MenuItem key={opt} value={opt}>{opt}</MenuItem>
            ))}
        </Select>
        <Typography sx={{ mx: 1 }}>Has a</Typography>
        <Select
            size="small"
            value={value?.right || cfg.rightDropdown.default || ""}
            onChange={(e) => update({ ...value, right: e.target.value })}
            sx={{ minWidth: 120 }}
        >
            {(cfg.rightDropdown.options || []).map((opt: string) => (
                <MenuItem key={opt} value={opt}>{opt}</MenuItem>
            ))}
        </Select>
    </Box>
);
const renderTextArea = (key: string, cfg: any, value: any, update: any) => (
    <Box key={key} display="flex" alignItems="flex-start" mb={3}>
        <Typography sx={{ width: 160, fontWeight: "bold", pt: 1 }}>{cfg.label || key}</Typography>
        <TextField
            multiline
            fullWidth
            minRows={3}
            size="small"
            placeholder={cfg.placeholder || ""}
            value={value || ""}
            onChange={(e) => update(e.target.value)}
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
                        case "inline-dual-dropdown": return renderDualDropdown(key, cfg, value, update);
                        case "textarea": return renderTextArea(key, cfg, value, update);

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
