import React from "react";
import { Card, Typography, Chip, Box } from "@mui/material";

const DayCard = ({ day, events, isSelected, isHoliday, holidayObj, handleDateClick }) => {
  return (
    <Card
      onClick={() => handleDateClick(day.fullDate)}
      sx={{
        position: "relative",
        height: { xs: 80, sm: 100, md: 120 },
        p: 1,
        cursor: "pointer",
        bgcolor: isSelected ? "#28623aac" :
                isHoliday ? "#ff000061" :
                day.isCurrentMonth ? "#134e5e87" : "#0b3037ff",
        border: isSelected ? "3px solid #000000ff" :
                day.isToday ? "2px solid #1976d2" : "1px solid #e0e0e0",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {isHoliday && (
        <Chip
          label={holidayObj ? holidayObj.name : "Holiday"}
          size="small"
          color="error"
          sx={{ position: "absolute", top: 110, left: 50 }}
        />
      )}

      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="caption" sx={{ fontWeight: 600, color: isHoliday ? "red" : "text.secondary" }}>
          {day.fullDate.format("ddd")}
        </Typography>
        <Typography
          variant="caption"
          sx={{
            fontWeight: day.isToday ? "bold" : "normal",
            color: isHoliday
              ? "red"
              : day.isCurrentMonth
              ? "text.primary"
              : "text.disabled",
          }}
        >
          {day.date}
        </Typography>
      </Box>

      <Box sx={{ mt: 0.5, flexGrow: 1, overflow: "hidden" }}>
        {events.map((event, i) => (
          <Chip
            key={i}
            size="small"
            label={event.title}
            color={event.completed ? "success" : "primary"}
            variant="outlined"
            sx={{ mb: 0.5, fontSize: "0.65rem", maxWidth: "100%" }}
          />
        ))}
      </Box>
    </Card>
  );
};

export default DayCard;
