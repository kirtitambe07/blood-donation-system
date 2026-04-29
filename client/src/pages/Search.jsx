import { useState } from "react";
import axios from "axios";

function Search() {
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [donors, setDonors] = useState([]);

  const searchDonor = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/search?bloodGroup=${bloodGroup}&city=${city}`
      );
      setDonors(res.data);
    } catch (err) {
      console.log(err);
      alert("Search failed");
    }
  };

  return (
    <div className="page">
      <h1>🔍 Find Blood Donors</h1>

      <div className="form">
        {/* ✅ DROPDOWN */}
        <select onChange={(e) => setBloodGroup(e.target.value)}>
          <option value="">Select Blood Group</option>
          <option>A+</option>
          <option>B+</option>
          <option>O+</option>
          <option>AB+</option>
          <option>A-</option>
          <option>B-</option>
          <option>O-</option>
          <option>AB-</option>
        </select>

        <input
          placeholder="Enter City"
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={searchDonor}>Search</button>
      </div>

      <div className="card-container">
        {/* ✅ NO RESULT */}
        {donors.length === 0 ? (
          <p>No donors found</p>
        ) : (
          donors.map((d) => (
            <div className="card" key={d.id}>
              <h3>{d.name}</h3>
              <p>{d.bloodGroup} • {d.city}</p>
              <p>{d.phone}</p>

              <span className="badge green">Available</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Search;