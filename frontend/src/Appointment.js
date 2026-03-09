import React, { useEffect, useState } from "react";
import axios from "axios";

const Appointment = () => {
  const [appointments, setAppointments] = useState([]);
  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patient, setPatient] = useState("");
  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState("");
  const [editingId, setEditingId] = useState(null);

  const API_APPOINTMENT = "http://127.0.0.1:8000/api/appointments/";
  const API_PATIENT = "http://127.0.0.1:8000/api/patients/";
  const API_DOCTOR = "http://127.0.0.1:8000/api/doctors/";

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resAppointments, resPatients, resDoctors] = await Promise.all([
          axios.get(API_APPOINTMENT),
          axios.get(API_PATIENT),
          axios.get(API_DOCTOR)
        ]);
        setAppointments(resAppointments.data);
        setPatients(resPatients.data);
        setDoctors(resDoctors.data);
      } catch (error) {
        console.error("Error fetching appointments data:", error);
      }
    };
    fetchData();
  }, []);

  const addOrUpdateAppointment = async () => {
    if (!patient || !doctor || !date) return alert("Select all fields!");
    try {
      if (editingId) {
        await axios.put(API_APPOINTMENT + editingId + "/", { patient, doctor, date });
        setEditingId(null);
      } else {
        await axios.post(API_APPOINTMENT, { patient, doctor, date });
      }
      setPatient(""); setDoctor(""); setDate("");

      const res = await axios.get(API_APPOINTMENT);
      setAppointments(res.data);
    } catch (error) {
      console.error("Error adding/updating appointment:", error);
    }
  };

  const editAppointment = (a) => {
    setEditingId(a.id);
    setPatient(a.patient);
    setDoctor(a.doctor);
    setDate(a.date);
  };

  const deleteAppointment = async (id) => {
    try {
      await axios.delete(API_APPOINTMENT + id + "/");
      const res = await axios.get(API_APPOINTMENT);
      setAppointments(res.data);
    } catch (error) {
      console.error("Error deleting appointment:", error);
    }
  };

  return (
    <div>
      <h2>Appointment</h2>

      <select value={patient} onChange={e => setPatient(e.target.value)}>
        <option value="">Select Patient</option>
        {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>

      <select value={doctor} onChange={e => setDoctor(e.target.value)}>
        <option value="">Select Doctor</option>
        {doctors.map(d => <option key={d.id} value={d.id}>{d.name} ({d.specialization})</option>)}
      </select>

      <input type="date" value={date} onChange={e => setDate(e.target.value)} />
      <button onClick={addOrUpdateAppointment}>{editingId ? "Update" : "Add"}</button>

      <ul>
        {appointments.map(a => (
          <li key={a.id}>
            Patient: {patients.find(p => p.id === a.patient)?.name || a.patient} | 
            Doctor: {doctors.find(d => d.id === a.doctor)?.name || a.doctor} | 
            Date: {a.date} 
            <button onClick={() => editAppointment(a)}>Edit</button>
            <button onClick={() => deleteAppointment(a.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Appointment;