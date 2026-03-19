import React from "react";
import {
    Box,
    Typography,
    TextField,
} from "@mui/material";
import Accordion from "./Accordion";
import { useDispatch, useSelector } from "react-redux";
import { setFormTitle } from "../../Store/Slice/addFormFieldSlice";

export default function AddFormFields() {
    const dispatch = useDispatch();
    const title = useSelector((state: any) => state.config.FormTitle || '');

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(setFormTitle(e.target.value));
    };

    return (
        <Box p={2}>
            <Box mb={3}>
                <Typography fontWeight="bold" mb={1}>Title</Typography>
                <TextField
                    sx={{ width: "50%" }}
                    placeholder="Enter Title here"
                    value={title}
                    onChange={handleTitleChange}
                />
            </Box>

            <Accordion />
        </Box>
    );
}
