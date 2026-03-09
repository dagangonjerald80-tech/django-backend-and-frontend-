import React, { useEffect, useState } from "react";
import axios from "axios";

const Doctor = () => {
  const [doctors, setDoctors] = useState([]);
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [editingId, setEditingId] = useState(null);

  const API = "http://127.0.0.1:8000/api/doctors/";

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(API);
        setDoctors(res.data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      }
    };
    fetchDoctors();
  }, []);

  const addOrUpdateDoctor = async () => {
    if (!name || !specialization) return alert("Fill all fields!");
    try {
      if (editingId) {
        await axios.put(API + editingId + "/", { name, specialization });
        setEditingId(null);
      } else {
        await axios.post(API, { name, specialization });
      }
      setName(""); setSpecialization("");

      const res = await axios.get(API);
      setDoctors(res.data);
    } catch (error) {
      console.error("Error adding/updating doctor:", error);
    }
  };

  const editDoctor = (d) => {
    setEditingId(d.id);
    setName(d.name);
    setSpecialization(d.specialization);
  };

  const deleteDoctor = async (id) => {
    try {
      await axios.delete(API + id + "/");
      const res = await axios.get(API);
      setDoctors(res.data);
    } catch (error) {
      console.error("Error deleting doctor:", error);
    }
  };

  return (
    <div>
      <h2>Doctor</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Specialization" value={specialization} onChange={e => setSpecialization(e.target.value)} />
      <button onClick={addOrUpdateDoctor}>{editingId ? "Update" : "Add"}</button>

      <ul>
        {doctors.map(d => (
          <li key={d.id}>
            {d.name} - {d.specialization}{" "}
            <button onClick={() => editDoctor(d)}>Edit</button>
            <button onClick={() => deleteDoctor(d.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Doctor;