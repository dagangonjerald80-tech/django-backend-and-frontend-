import React from "react";
import Patient from "./Patient";
import Doctor from "./Doctor";
import Appointment from "./Appointment";

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Hospital Management System</h1>
      <Patient />
      <hr />
      <Doctor />
      <hr />
      <Appointment />
    </div>
  );
};

export default App;