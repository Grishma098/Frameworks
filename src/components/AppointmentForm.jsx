import React, { useState, useEffect } from "react";
import {
  Grid,
  TextField,
  Button,
  MenuItem,
  Select,
  InputLabel,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormHelperText,
  Checkbox,
  Typography,
} from "@mui/material";
import { LocalizationProvider, DatePicker, TimePicker } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const DOCTORS = [
  { name: "Dr. Rao – Cardiology", dept: "Cardiology" },
  { name: "Dr. Meera – Dermatology", dept: "Dermatology" },
  { name: "Dr. Arjun – Pediatrics", dept: "Pediatrics" },
];

const DEPARTMENTS = ["Cardiology", "Dermatology", "Pediatrics", "General Medicine"];

const defaultForm = {
  patientName: "",
  phone: "",
  email: "",
  doctor: "",
  department: "",
  date: null,
  time: null,
  visitType: "New",
  notes: "",
  consent: false,
};

export default function AppointmentForm({ onAdd }) {
  const [form, setForm] = useState(defaultForm);
  const [errors, setErrors] = useState({});

  // Auto-fill department when doctor is selected
  useEffect(() => {
    const selectedDoctor = DOCTORS.find((d) => d.name === form.doctor);
    if (selectedDoctor && form.department !== selectedDoctor.dept) {
      setForm((prev) => ({ ...prev, department: selectedDoctor.dept }));
    }
  }, [form.doctor]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.patientName.trim()) newErrors.patientName = "Patient name is required";
    if (!/^[0-9]{10}$/.test(form.phone)) newErrors.phone = "Enter a valid 10-digit phone number";
    if (form.email && !/^[\w.-]+@[\w.-]+\.\w+$/.test(form.email)) newErrors.email = "Invalid email format";
    if (!form.doctor) newErrors.doctor = "Doctor is required";
    if (!form.department) newErrors.department = "Department is required";
    if (!form.date || dayjs(form.date).isBefore(dayjs(), "day")) newErrors.date = "Choose a future date";
    if (!form.time) newErrors.time = "Select appointment time";
    if (!form.consent) newErrors.consent = "You must agree to policies";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);

    if (Object.keys(validation).length === 0) {
      const formatted = {
        ...form,
        date: form.date ? form.date.format("YYYY-MM-DD") : "",
        time: form.time ? form.time.format("HH:mm") : "",
      };
      onAdd(formatted);
      setForm(defaultForm);
      setErrors({});
    }
  };

  const handleReset = () => {
    setForm(defaultForm);
    setErrors({});
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          {/* Patient Name */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              required
              label="Patient Name"
              name="patientName"
              value={form.patientName}
              onChange={handleChange}
              error={!!errors.patientName}
              helperText={errors.patientName}
              size="small"
            />
          </Grid>

          {/* Phone Number */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              required
              label="Phone Number"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              error={!!errors.phone}
              helperText={errors.phone}
              size="small"
            />
          </Grid>

          {/* Email */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
              size="small"
            />
          </Grid>

          {/* Doctor */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small" error={!!errors.doctor}>
              <InputLabel>Doctor</InputLabel>
              <Select name="doctor" value={form.doctor} label="Doctor" onChange={handleChange}>
                {DOCTORS.map((d) => (
                  <MenuItem key={d.name} value={d.name}>
                    {d.name}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{errors.doctor}</FormHelperText>
            </FormControl>
          </Grid>

          {/* Department */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth size="small" error={!!errors.department}>
              <InputLabel>Department</InputLabel>
              <Select name="department" value={form.department} label="Department" onChange={handleChange}>
                {DEPARTMENTS.map((d) => (
                  <MenuItem key={d} value={d}>
                    {d}
                  </MenuItem>
                ))}
              </Select>
              <FormHelperText>{errors.department}</FormHelperText>
            </FormControl>
          </Grid>

          {/* Appointment Date */}
          <Grid item xs={12} sm={6}>
            <DatePicker
              label="Appointment Date"
              value={form.date}
              onChange={(newValue) => setForm((prev) => ({ ...prev, date: newValue }))}
              disablePast
              slotProps={{
                textField: { fullWidth: true, error: !!errors.date, helperText: errors.date, size: "small" },
              }}
            />
          </Grid>

          {/* Appointment Time */}
          <Grid item xs={12} sm={6}>
            <TimePicker
              label="Appointment Time"
              value={form.time}
              onChange={(newValue) => setForm((prev) => ({ ...prev, time: newValue }))}
              slotProps={{
                textField: { fullWidth: true, error: !!errors.time, helperText: errors.time, size: "small" },
              }}
            />
          </Grid>

          {/* Visit Type */}
          <Grid item xs={12}>
            <FormControl component="fieldset">
              <Typography variant="subtitle2" gutterBottom>
                Visit Type
              </Typography>
              <RadioGroup row name="visitType" value={form.visitType} onChange={handleChange}>
                <FormControlLabel value="New" control={<Radio />} label="New" />
                <FormControlLabel value="Follow-up" control={<Radio />} label="Follow-up" />
              </RadioGroup>
            </FormControl>
          </Grid>

          {/* Notes */}
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Symptoms / Notes"
              name="notes"
              multiline
              rows={3}
              inputProps={{ maxLength: 200 }}
              value={form.notes}
              onChange={handleChange}
              size="small"
            />
          </Grid>

          {/* Consent */}
          <Grid item xs={12}>
            <FormControl error={!!errors.consent}>
              <FormControlLabel
                control={<Checkbox name="consent" checked={form.consent} onChange={handleChange} />}
                label="I agree to clinic policies"
              />
              <FormHelperText>{errors.consent}</FormHelperText>
            </FormControl>
          </Grid>

          {/* Buttons */}
          <Grid item xs={12} sx={{ display: "flex", gap: 2 }}>
            <Button type="submit" variant="contained">
              Submit
            </Button>
            <Button type="button" variant="outlined" onClick={handleReset}>
              Reset
            </Button>
          </Grid>
        </Grid>
      </form>
    </LocalizationProvider>
  );
}
