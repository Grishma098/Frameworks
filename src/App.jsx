

import React, { useState } from "react";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Divider,
  Grid,
  Snackbar,
  Alert,
} from "@mui/material";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentCard from "./components/AppointmentCard";

export default function App() {
  const [appointments, setAppointments] = useState([]);
  const [snack, setSnack] = useState({ open: false, message: "" });

  const addAppointment = (appt) => {
    setAppointments([{ ...appt, id: Date.now().toString(), status: "Booked" }, ...appointments]);
    setSnack({ open: true, message: "Appointment booked" });
  };

  const removeAppointment = (id) => {
    setAppointments(appointments.filter((a) => a.id !== id));
    setSnack({ open: true, message: "Appointment cancelled" });
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
      {/* Form Card */}
      <Card sx={{ mb: 4, borderRadius: 3, boxShadow: 4, bgcolor: "#f5f5f5" }}>
        <CardContent sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom sx={{ mb: 3, color: "#1976d2" }}>
            Book Appointment
          </Typography>
          <AppointmentForm onAdd={addAppointment} />
        </CardContent>
      </Card>

      <Divider sx={{ my: 4 }} />

      {/* Appointment Cards */}
      <Grid container spacing={3}>
        {appointments.length === 0 ? (
          <Grid item xs={12}>
            <Typography color="text.secondary" sx={{ textAlign: "center", mt: 3 }}>
              No appointments yet.
            </Typography>
          </Grid>
        ) : (
          appointments.map((appt) => (
            <Grid item xs={12} sm={6} key={appt.id}>
              <AppointmentCard
                appt={appt}
                onDelete={removeAppointment}
                onEdit={() => {}}
              />
            </Grid>
          ))
        )}
      </Grid>

      {/* Snackbar */}
      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack({ ...snack, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          severity="success"
          onClose={() => setSnack({ ...snack, open: false })}
          sx={{ width: "100%", fontWeight: "bold" }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}