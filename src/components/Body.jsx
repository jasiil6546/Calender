import React, { useState } from "react";
import { Box, Divider } from "@mui/material";
import dayjs from "dayjs";

import CalendarHeader from "../components/calender/CalendarHeader";
import CalendarGrid from "../components/calender/Grid";
import Emodal from "../components/calender/Modael"

const Body = () => {
  const [year, setYear] = useState(dayjs().year());
  const [month, setMonth] = useState(dayjs().month());
  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(dayjs());

  const [events] = useState({
    "2023-06-07": [{ title: "Food Waste Hackathon", completed: false }],
    "2023-06-13": [{ title: "Public Speaking", completed: false }],
    "2023-06-21": [{ title: "AI Supertool Talk", completed: true }],
  });

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  // Generate calendar
  const generateCalendar = () => {
    const startOfMonth = dayjs(new Date(year, month, 1));
    const endOfMonth = dayjs(new Date(year, month + 1, 0));
    const startDay = startOfMonth.day();
    const daysInMonth = endOfMonth.date();
    const today = dayjs();
    const days = [];

    for (let i = 0; i < startDay; i++) {
      days.push({
        date: startOfMonth.subtract(startDay - i, "day").date(),
        fullDate: startOfMonth.subtract(startDay - i, "day"),
        isCurrentMonth: false,
      });
    }

    for (let i = 1; i <= daysInMonth; i++) {
      const currentDate = dayjs(new Date(year, month, i));
      days.push({
        date: i,
        fullDate: currentDate,
        isCurrentMonth: true,
        isToday: currentDate.isSame(today, "day"),
      });
    }

    const remainingDays = 42 - days.length;
    for (let i = 1; i <= remainingDays; i++) {
      const nextDate = endOfMonth.add(i, "day");
      days.push({ date: i, fullDate: nextDate, isCurrentMonth: false });
    }
    return days;
  };

  const holidays = [
    { date: dayjs("2025-01-26"), name: "Republic Day" },
    { date: dayjs("2025-08-15"), name: "Independence Day" },
    { date: dayjs("2025-10-02"), name: "Gandhi Jayanti" },
    { date: dayjs("2025-12-25"), name: "Christmas" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <CalendarHeader selectedDate={selectedDate} setSelectedDate={setSelectedDate} setYear={setYear} setMonth={setMonth} />
      <Divider sx={{ mb: 2 }} />
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", textAlign: "center", py: 1, fontWeight: 600 }}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <Box key={d} sx={{ color: d === "Sun" ? "red" : "gray", borderRadius: 1, py: 0.5 }}>{d}</Box>
        ))}
      </Box>
      <CalendarGrid calendarDays={generateCalendar()} events={events} selectedDate={selectedDate} handleDateClick={handleDateClick} holidays={holidays} />
      <Emodal open={open} handleClose={handleClose} selectedDate={selectedDate} events={events} />
    </Box>
  );
};

export default Body;
