import React, { useContext } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import FormGroup from "@mui/material/FormGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/joy/Switch"; // Joy UI Switch
import DarkMode from "@mui/icons-material/DarkMode";
import { FooterContext } from "../context/FooterContext"; // adjust path

const Foot = () => {
  const { footerColor, toggleFooterColor } = useContext(FooterContext);

  return (
    <Box sx={{ flexGrow: 1, bgcolor: footerColor }}>
      <AppBar
        position="fixed"
        color="primary"            
        sx={{ top: "auto", bottom: 0, paddingY: 1,bgcolor: footerColor}}
      >
        <Toolbar sx={{ justifyContent: "space-between",bgcolor: footerColor}}>
         <Typography variant="body1">
  © 2025 My Calendar
</Typography>
          <FormGroup>
            <FormControlLabel
              control={
                <Switch
                  size="lg"
                  checked={footerColor === "white"}
                  onChange={toggleFooterColor}
                  slotProps={{
                    input: { "aria-label": "Dark mode" },
                    thumb: {
                      children: <DarkMode />,
                    },
                  }}
                  sx={{ "--Switch-thumbSize": "16px" }}
                />
              }
              
            />
          </FormGroup>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Foot;




