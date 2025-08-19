import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs"; 
const CalendarHeader = ({ selectedDate, setSelectedDate, setYear, setMonth }) => {
  const handleDateChange = (newValue) => {
    if (newValue) {
      setSelectedDate(newValue);
      setYear(newValue.year());
      setMonth(newValue.month());
    }
  };
    const handleTodayClick = () => {
    const today = dayjs();
    setSelectedDate(today);
    setYear(today.year());
    setMonth(today.month());
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={600} gutterBottom>
        Events Calendar
      </Typography>

      <Box sx={{ display: "flex",
    flexDirection: { xs: "column", sm: "row" }, // 📱 column on mobile
    justifyContent: "space-between",
    alignItems: { xs: "flex-start", sm: "center" },
    gap: 2,
    mb: 2, }}>
        {/* LEFT BUTTONS */}
        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Button size="small" sx={{ mr: 1 }}>Calendar</Button>
          <Button size="small">All events</Button>
          <Button size="small">Gallery</Button>
        </Box>

        {/* RIGHT SECTION */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1,flexWrap: "wrap" }}>
         <Button size="small" onClick={handleTodayClick} variant="outlined">
            Today
          </Button>

          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              value={selectedDate}
              onChange={handleDateChange}
              slotProps={{
                textField: {
                  size: "small",
                  sx: { minWidth: { xs: "100%", sm: "160px" } },
                  placeholder: selectedDate ? selectedDate.format('DD/MM/YYYY') : "Day/Month/Year",
                },
              }}
            />
          </LocalizationProvider>
        </Box>
      </Box>
    </Box>
  );
};

export default CalendarHeader;

