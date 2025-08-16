import React, { useContext, useEffect, useState } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import dayjs from "dayjs";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormGroup from "@mui/material/FormGroup";
import "../App.css";
import { HeaderContext } from "../context/HeaderContext";

function Head() {
  const { headerColor, toggleHeaderColor } = useContext(HeaderContext);
  const [currentTime, setCurrentTime] = useState(dayjs());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(dayjs());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Text color: black if header is white, else white
  const textColor = headerColor === "white" ? "black" : "white";

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar
        position="static"
        sx={{ backgroundColor: headerColor, color: textColor }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          {/* Time & Date on Left */}
          <Box
            sx={{
              textAlign: "left",
              flexDirection: "column",
              minWidth: { xs: "100px", sm: "150px", md: "200px" },
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, color: textColor }}>
              {currentTime.format("hh:mm:ss A")}
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontWeight: 500, color: textColor }}
            >
              {currentTime.format("dddd, MMMM D, YYYY")}
            </Typography>
          </Box>

          {/* Centered Calendar Title */}
          <Typography
            variant="h5"
            sx={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-100%)",
              fontWeight: 700,
              letterSpacing: 0.5,
              justifyContent: "center",
              fontFamily: "'Roboto', sans-serif",
              display: { xs: "none", sm: "block" },
              color: textColor,
            }}
          >
            Calendar
          </Typography>

          {/* Switch Button on Right */}
<FormGroup>
  <FormControlLabel
    sx={{ color: textColor }} // Label text color
    control={
      <Switch
        checked={headerColor === "white"}
        onChange={toggleHeaderColor}
        aria-label="color switch"
        sx={{
          // Thumb color when checked
          "& .MuiSwitch-switchBase.Mui-checked": {
            color: headerColor === "white" ? "#0f0f0fff" : "#000000ff",
          },
          // Track color when checked
          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
            backgroundColor:
              headerColor === "white" ? "#4a3535ff" : "#28e222ff",
            opacity: 1, // Make sure custom color is visible
          },
          // Thumb color when unchecked
          "& .MuiSwitch-switchBase": {
            color: headerColor === "white" ? "#171b1eff" : "#ffffffff",
          },
          // Track color when unchecked
          "& .MuiSwitch-track": {
            backgroundColor:
              headerColor === "white" ? "#90caf9" : "#e2c6c6ff",
            opacity: 1,
          },
        }}
      />
    }
    label={headerColor === "white" ? "Dark Mode" : "Light Mode"}
  />
</FormGroup>


        </Toolbar>
      </AppBar>
    </Box>
  );
}

export default Head;
