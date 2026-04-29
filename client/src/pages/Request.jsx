import { useState, useEffect } from "react";
import axios from "axios";

function Request() {
  const [patientName, setPatientName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [units, setUnits] = useState("");
  const [requests, setRequests] = useState([]);

  // ✅ Submit Request
  const submitRequest = async () => {
    if (!patientName || !bloodGroup || !city || !units) {
      alert("All fields required");
      return;
    }

    try {
      await axios.post("http://localhost:5000/request", {
        patient_name: patientName,
        bloodGroup,
        city,
        units_needed: units,
      });

      alert("Request Submitted");

      setPatientName("");
      setBloodGroup("");
      setCity("");
      setUnits("");

      getRequests();
    } catch (err) {
      console.log(err);
      alert("Error submitting request");
    }
  };

  // ✅ Get Requests (SAFE FIX)
  const getRequests = async () => {
    try {
      const res = await axios.get("http://localhost:5000/requests");

      // 🔥 IMPORTANT FIX
      if (Array.isArray(res.data)) {
        setRequests(res.data);
      } else {
        setRequests([]);
      }
    } catch (err) {
      console.log(err);
      setRequests([]); // prevent crash
    }
  };

  useEffect(() => {
    getRequests();
  }, []);

  return (
    <div className="page">
      <h1>🩸 Blood Request</h1>

      <div className="form">
        <input
          placeholder="Patient Name"
          value={patientName}
          onChange={(e) => setPatientName(e.target.value)}
        />

        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
        >
          <option value="">Blood Group</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>O+</option>
          <option>O-</option>
          <option>AB+</option>
          <option>AB-</option>
        </select>

        <input
          placeholder="City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          placeholder="Units Needed"
          value={units}
          onChange={(e) => setUnits(e.target.value)}
        />

        <button onClick={submitRequest}>Submit Request</button>
      </div>

      <h2>All Requests</h2>

      <div className="card-container">
        {/* 🔥 SAFE RENDER */}
        {Array.isArray(requests) && requests.length > 0 ? (
          requests.map((r) => (
            <div className="card" key={r.id}>
              <h3>{r.patient_name}</h3>
              <p>{r.bloodGroup} • {r.city}</p>
              <p>Units: {r.units_needed}</p>
            </div>
          ))
        ) : (
          <p>No requests yet</p>
        )}
      </div>
    </div>
  );
}

export default Request;