import React from "react";
import { Modal, Box, Typography, Divider, List, ListItem, Checkbox, ListItemText, Button } from "@mui/material";

const EModal = ({ open, handleClose, selectedDate, events }) => {
  return (
    <Modal open={open} onClose={handleClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "90%", sm: 450 },
          bgcolor: "background.paper",
          boxShadow: "0px 8px 24px rgba(0,0,0,0.2)",
          p: 4,
          borderRadius: 3,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: "bold", textAlign: "center", mb: 1, color: "primary.main" }}>
          {selectedDate && selectedDate.format("dddd, MMMM D, YYYY")}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center", mb: 2 }}>
          {new Date().toLocaleTimeString()}
        </Typography>
        <Divider sx={{ my: 2 }} />

        {selectedDate && events[selectedDate.format("YYYY-MM-DD")] ? (
          <List>
            {events[selectedDate.format("YYYY-MM-DD")].map((event, i) => (
              <ListItem key={i} sx={{ border: "1px solid #e0e0e0", borderRadius: 2, mb: 1, p: 1.5 }}>
                <Checkbox checked={event.completed} />
                <ListItemText primary={event.title} />
              </ListItem>
            ))}
          </List>
        ) : (
          <Typography sx={{ textAlign: "center", mt: 2, color: "text.secondary" }}>No events</Typography>
        )}

        <Divider sx={{ my: 3 }} />
        <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
          <Button variant="contained" fullWidth sx={{ borderRadius: 2 }}>
            + Add Event
          </Button>
          <Button variant="outlined" color="secondary" fullWidth sx={{ borderRadius: 2 }} onClick={handleClose}>
            Close
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};

export default EModal;


