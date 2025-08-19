import React from "react";
import { Box } from "@mui/material";
import DayCard from "./DayCard";

const Grid = ({ calendarDays, events, selectedDate, handleDateClick, holidays }) => {
  return (
    <Box
      sx={{
        display: "grid",
         gridTemplateColumns: {
         xs: "repeat(2, 1fr)",   // 📱 2 columns on mobile
        sm: "repeat(4, 1fr)",   // 📱 4 columns on small screens
          md: "repeat(7, 1fr)",   // 💻 full 7 columns on desktop
    },
        gap: 0.5,
      }}
    >
      {calendarDays.map((day, idx) => {
        const dayEvents = events[day.fullDate.format("YYYY-MM-DD")] || [];
        const isSunday = day.fullDate.day() === 0;
        const holidayObj = holidays.find((h) => h.date.isSame(day.fullDate, "day"));
        const isHoliday = isSunday || !!holidayObj;
        const isSelected = selectedDate && day.fullDate.isSame(selectedDate, "day");

        return (
          <DayCard
            key={idx}
            day={day}
            events={dayEvents}
            isSelected={isSelected}
            isHoliday={isHoliday}
            holidayObj={holidayObj}
            handleDateClick={handleDateClick}
          />
        );
      })}
    </Box>
  );
};

export default Grid;
