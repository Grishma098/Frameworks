
import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Typography,
  Avatar,
  IconButton,
  Chip,
  Stack,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import EventIcon from "@mui/icons-material/Event";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ConfirmDialog from "./ConfirmDialog";

export default function AppointmentCard({ appt, onEdit, onDelete }) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Generate initials from doctor name
  const initials = appt.doctor
    ? appt.doctor
        .split(" ")
        .map((w) => w[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "?";

  const handleDelete = () => {
    setConfirmOpen(false);
    onDelete(appt.id);
  };

  return (
    <>
      <Card
        sx={{
          borderRadius: 3,
          boxShadow: 2,
          "&:hover": { boxShadow: 4 },
        }}
      >
        <CardHeader
          avatar={<Avatar>{initials}</Avatar>}
          title={appt.doctor}
          subheader={appt.department}
        />

        <CardContent>
          <Stack spacing={1}>
            <Stack direction="row" alignItems="center" spacing={1}>
              <EventIcon fontSize="small" color="primary" />
              <Typography variant="body1">{appt.date}</Typography>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={1}>
              <AccessTimeIcon fontSize="small" color="primary" />
              <Typography variant="body1">{appt.time}</Typography>
            </Stack>

            <Typography variant="body2">
              <strong>Patient:</strong> {appt.patientName}
            </Typography>
            <Typography variant="body2">
              <strong>Phone:</strong> {appt.phone}
            </Typography>

            {appt.notes && (
              <Typography
                variant="body2"
                sx={{ color: "text.secondary", mt: 1 }}
              >
                Notes: {appt.notes}
              </Typography>
            )}

            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <Chip
                label={appt.visitType}
                color={appt.visitType === "New" ? "primary" : "secondary"}
                size="small"
              />
              <Chip label={appt.status || "Booked"} color="success" size="small" />
            </Stack>
          </Stack>
        </CardContent>

        <CardActions disableSpacing>
          <IconButton color="primary" size="small" onClick={() => onEdit(appt)}>
            <EditIcon fontSize="small" />
          </IconButton>

          <IconButton color="error" size="small" onClick={() => setConfirmOpen(true)}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </CardActions>
      </Card>

      {/* Confirm Dialog */}
      <ConfirmDialog
        open={confirmOpen}
        title="Cancel Appointment"
        message="Are you sure you want to cancel this appointment?"
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}