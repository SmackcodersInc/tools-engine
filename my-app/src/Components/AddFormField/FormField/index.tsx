import React from "react";
import { Box, Typography, Select, MenuItem, TextField, FormControl, RadioGroup, FormControlLabel, Radio, Switch } from "@mui/material";

type Field = {
    type: string;
    label: string;
    name: string;
    [key: string]: any;
};

interface Props {
    field: Field;
    index: number;
    template: any;
    updateField: (index: number, key: keyof Field, value: any) => void;
}

const FormField: React.FC<Props> = ({ field, index, template, updateField }) => {

    if (!template) return null;

    const excluded = ["type", "label", "name", "options", "default"];

    return (
        <>
            {Object.entries(template)
                .filter(([key]) => !excluded.includes(key))
                .map(([key, config]) => {
                    const cfg = config as any;
                    const label = cfg.label || key;

                    if (cfg.type === "dropdown") {
                        return (
                            <Box key={key} display="flex" alignItems="center" mb={1}>
                                <Typography sx={{ width: 160, fontWeight: "bold" }}>{label}</Typography>
                                <Select
                                    fullWidth
                                    size="small"
                                    displayEmpty
                                    value={field[key] || ""}
                                    onChange={(e) => updateField(index, key as keyof Field, e.target.value)}
                                >
                                    {cfg.default && (
                                        <MenuItem value="">{cfg.default}</MenuItem>
                                    )}
                                    {(cfg.options || []).map((opt: string) => (
                                        <MenuItem key={opt} value={opt}>
                                            {opt}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </Box>
                        );
                    }


                    if (cfg.type === "checkbox") {
                        return (
                            <Box key={key} display="flex" alignItems="center" mb={1}>
                                <Typography sx={{ width: 160, fontWeight: "bold" }}>{label}</Typography>
                                <input
                                    type="checkbox"
                                    checked={!!field[key]}
                                    onChange={(e) => updateField(index, key as keyof Field, e.target.checked)}
                                />
                            </Box>
                        );
                    }

                    if (cfg.type === "radio") {
                        return (
                            <Box key={key} display="flex" alignItems="center" mb={1}>
                                <Typography
                                    sx={{
                                        width: 160, // Consistent label width
                                        flexShrink: 0,
                                        fontWeight: "bold"
                                    }}
                                >
                                    {label}
                                </Typography>
                                <FormControl component="fieldset">
                                    <RadioGroup
                                        row // This prop arranges radio buttons horizontally
                                        aria-label={label}
                                        name={`${field.name}-${key}`}
                                        value={field[key] || ""}
                                        onChange={(e) => updateField(index, key as keyof Field, e.target.value)}
                                    >
                                        {(cfg.options || []).map((opt: string) => (
                                            <FormControlLabel
                                                key={opt}
                                                value={opt}
                                                control={<Radio size="small" />}
                                                label={opt}
                                            />
                                        ))}
                                    </RadioGroup>
                                </FormControl>
                            </Box>
                        );
                    }
                    
                    if (cfg.type === "number") {
                        const isCompact = ["rows", "characterlimit", "columns", "min", "max", "step"].includes(key); // compact keys

                        return (
                            // <Box key={key} display="flex" alignItems="center" mb={1}>
                            //     <Typography sx={{ width: 160, fontWeight: "bold", mr: 0.5 }}>{label}</Typography>
                            //     <input
                            //         type="number"
                            //         value={field[key] || cfg.default || ""}
                            //         min={cfg.min}
                            //         max={cfg.max}
                            //         step={cfg.step || 1}
                            //         onChange={(e) => updateField(index, key as keyof Field, e.target.value)}
                            //         style={{
                            //             width: isCompact ? 100 : "100%",
                            //             padding: 6,
                            //             fontSize: 14,
                            //         }}
                            //     />
                            // </Box>
                            <Box key={key} display="flex" alignItems="center" mb={1}>
                                <Typography sx={{ width: 160, fontWeight: "bold" }}>{label}</Typography>
                                <TextField
                                    type="number"
                                    fullWidth
                                    size="small"
                                    placeholder={cfg.placeholder || ""}
                                    value={field[key] || ""}
                                    inputProps={{
                                        min: cfg.min,
                                        max: cfg.max,
                                        step: cfg.step || 1,
                                    }}
                                    onChange={(e) => updateField(index, key as keyof Field, e.target.value)}
                                />
                            </Box>
                        );

                    }
                    if (cfg.type === "toogle") {
                        return (
                            <Box key={key} display="flex" alignItems="center" mb={1}>
                                <Typography sx={{ width: 160, fontWeight: "bold" }}>{label}</Typography>
                                <FormControlLabel
                                    control={
                                        <Switch
                                            size="small"
                                            checked={!!field[key]}
                                            onChange={(e) => updateField(index, key as keyof Field, e.target.checked)}
                                        />
                                    }
                                    label={field[key] ? "Yes" : "No"}
                                />
                            </Box>
                        );
                    }

                    return (
                        <Box key={key} display="flex" alignItems="center" mb={1}>
                            <Typography sx={{ width: 160, fontWeight: "bold" }}>{label}</Typography>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder={cfg.placeholder || ""}
                                value={field[key] || ""}
                                onChange={(e) => updateField(index, key as keyof Field, e.target.value)}
                            />
                        </Box>
                    );
                })}
        </>
    );
};

export default FormField;
