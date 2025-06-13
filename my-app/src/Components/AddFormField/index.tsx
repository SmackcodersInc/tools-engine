import {
    Box,
    Typography,
    TextField,

} from "@mui/material";

import Accordion from "./Accordion";
export default function AddFormFields() {

    return (
        <Box p={2}>
            <Box mb={3}>
                <Typography fontWeight="bold" mb={1}>Title</Typography>
                <TextField fullWidth placeholder="Enter Title here" />
            </Box>

            <Accordion />

        </Box>
    );
}
