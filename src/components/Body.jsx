import React, { useState } from 'react';
import {
  Grid, Card, Typography, Modal, Box,
  Divider, List, ListItem, ListItemText,
  Checkbox, Button, Chip
} from '@mui/material';
import dayjs from 'dayjs';


const Body = () => {
  const [year, setYear] = useState(dayjs().year());
  const [month, setMonth] = useState(dayjs().month());

  const [open, setOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);

  // Sample events
  const [events] = useState({
    '2023-06-07': [
      { title: 'Food Waste Hackathon', completed: false, tag: "Hackathon" },
      { title: 'San Francisco Office', completed: false, tag: "Work" }
    ],
    '2023-06-13': [
      { title: 'Public Speaking', completed: false, tag: "Learning" }
    ],
    '2023-06-21': [
      { title: 'AI Supertool Talk', completed: true, tag: "Talk" }
    ]
  });

  const handleDateClick = (date) => {
    setSelectedDate(date);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  // Generate full calendar grid (6 rows * 7 days = 42 cells)
  const generateCalendar = () => {
    const startOfMonth = dayjs(new Date(year, month, 1));
    const endOfMonth = dayjs(new Date(year, month + 1, 0));
    const startDay = startOfMonth.day();
    const daysInMonth = endOfMonth.date();
    const today = dayjs();

    const days = [];

    // Previous month placeholders
    const prevMonthDays = startOfMonth.subtract(startDay, 'day');
    for (let i = 0; i < startDay; i++) {
      days.push({
        date: prevMonthDays.date() + i,
        fullDate: prevMonthDays.add(i, 'day'),
        isCurrentMonth: false
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const currentDate = dayjs(new Date(year, month, i));
      days.push({
        date: i,
        fullDate: currentDate,
        isCurrentMonth: true,
        isToday: currentDate.isSame(today, 'day')
      });
    }

    // Next month placeholders
    const remainingDays = 42 - days.length;
    const nextMonthDays = endOfMonth.add(1, 'day');
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        date: i,
        fullDate: nextMonthDays.add(i - 1, 'day'),
        isCurrentMonth: false
      });
    }

    return days;
  };

  const calendarDays = generateCalendar();

  const holidays = [
  { date: dayjs("2025-01-26"), name: "Republic Day" },
  { date: dayjs("2025-08-15"), name: "Independence Day" },
  { date: dayjs("2025-10-02"), name: "Gandhi Jayanti" },
  { date: dayjs("2025-12-25"), name: "Christmas" },
];





  return (
    <Box sx={{ p: 3 }}>
      {/* HEADER */}
      <Typography variant="h5" fontWeight={600} gutterBottom>
        Events Calendar
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
        <Box>
          <Button size="small" sx={{ mr: 1 }}>Calendar</Button>
          <Button size="small">All events</Button>
          <Button size="small">Gallery</Button>
        </Box>
        <Box>
          <Button size="small" sx={{ mr: 1 }}>Filter</Button>
          <Button size="small">Sort</Button>
        </Box>
      </Box>
      <Divider sx={{ mb: 2 }} />

         <Box
  sx={{
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    textAlign: "center",
    py: 1,
    fontWeight: 600,
  }}
>
  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
    <Box
      key={day}
      sx={{
        color: day === "Sun" ? "white" : "gray",
        bgcolor: day === "Sun" ? "red" : "transparent", // 👈 Sunday header red
        borderRadius: 1,
        py: 0.5,
      }}
    >
      {day}
    </Box>
  ))}
</Box>
 {/* CALENDAR GRID */}
<Box
  sx={{
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: 0.5,
  }}
>
{calendarDays.map((day, idx) => {
  const dayEvents = events[day.fullDate.format("YYYY-MM-DD")] || [];
  const isSunday = day.fullDate.day() === 0;

  // ✅ Check if this day matches a holiday
  const holidayObj = holidays.find((h) => h.date.isSame(day.fullDate, "day"));
  const isHoliday = isSunday || !!holidayObj;

    return (
      <Card
      key={idx}
      onClick={() => handleDateClick(day.fullDate)}
      sx={{
        position: "relative",
        height: 120,
        p: 1,
        cursor: "pointer",
        bgcolor: isHoliday ? "#ffebee" : day.isCurrentMonth ? "#fff" : "#f9f9f9",
        border: day.isToday ? "2px solid #1976d2" : "1px solid #e0e0e0",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ✅ Holiday Label */}
      {isHoliday && (
        <Chip
          label={holidayObj ? holidayObj.name : "Holiday"} // 👉 show actual holiday name
          size="small"
          color="error"
          sx={{ position: "absolute", top: 6, left: 6 }}
        />
      )}

      {/* ✅ Day name + Date */}
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          variant="caption"
          sx={{ fontWeight: 600, color: isHoliday ? "red" : "text.secondary" }}
        >
          {day.fullDate.format("ddd")} {/* Mon, Tue, ... */}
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

      {/* ✅ Events */}
      <Box sx={{ mt: 0.5, flexGrow: 1, overflow: "hidden" }}>
        {dayEvents.map((event, i) => (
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
  })}
</Box>




      {/* MODAL */}
      <Modal open={open} onClose={handleClose}>
        <Box sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 400,
          bgcolor: 'background.paper',
          boxShadow: 24,
          p: 8,
          borderRadius: 1
        }}>
          <Typography variant="h6">
            {selectedDate && selectedDate.format('dddd, MMMM D, YYYY')}
          </Typography>
          <Divider sx={{ my: 2 }} />
          {selectedDate && events[selectedDate.format('YYYY-MM-DD')] ? (
            <List>
              {events[selectedDate.format('YYYY-MM-DD')].map((event, i) => (
                <ListItem key={i}>
                  <Checkbox checked={event.completed} />
                  <ListItemText primary={event.title} />
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography>No events</Typography>
          )}
          <Button onClick={handleClose} sx={{ mt: 2 }}>Close</Button>
        </Box>
      </Modal>
    </Box>
  );
};

export default Body;
