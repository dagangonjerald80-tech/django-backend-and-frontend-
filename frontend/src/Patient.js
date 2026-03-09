import React, { useEffect, useState } from "react";
import axios from "axios";

const Patient = () => {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [illness, setIllness] = useState("");
  const [editingId, setEditingId] = useState(null);

  const API = "http://127.0.0.1:8000/api/patients/";

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const res = await axios.get(API);
        setPatients(res.data);
      } catch (error) {
        console.error("Error fetching patients:", error);
      }
    };
    fetchPatients();
  }, []);

  const addOrUpdatePatient = async () => {
    if (!name || !age || !illness) return alert("Fill all fields!");
    try {
      if (editingId) {
        await axios.put(API + editingId + "/", { name, age, illness });
        setEditingId(null);
      } else {
        await axios.post(API, { name, age, illness });
      }
      setName(""); setAge(""); setIllness("");

      const res = await axios.get(API);
      setPatients(res.data);
    } catch (error) {
      console.error("Error adding/updating patient:", error);
    }
  };

  const editPatient = (p) => {
    setEditingId(p.id);
    setName(p.name);
    setAge(p.age);
    setIllness(p.illness);
  };

  const deletePatient = async (id) => {
    try {
      await axios.delete(API + id + "/");
      const res = await axios.get(API);
      setPatients(res.data);
    } catch (error) {
      console.error("Error deleting patient:", error);
    }
  };

  return (
    <div>
      <h2>Patient</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Age" value={age} onChange={e => setAge(e.target.value)} />
      <input placeholder="Illness" value={illness} onChange={e => setIllness(e.target.value)} />
      <button onClick={addOrUpdatePatient}>{editingId ? "Update" : "Add"}</button>

      <ul>
        {patients.map(p => (
          <li key={p.id}>
            {p.name} - {p.age} - {p.illness} 
            <button onClick={() => editPatient(p)}>Edit</button>
            <button onClick={() => deletePatient(p.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Patient;