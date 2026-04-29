import { useState, useEffect } from "react";
import axios from "axios";

function Home() {
  const [name, setName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [donors, setDonors] = useState([]);

  // ✅ CHECK LOGIN (PROTECT PAGE)
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      window.location.href = "/login";
    } else {
      getDonors();
    }
  }, []);

  // ✅ LOGOUT
  const logout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // ✅ REGISTER DONOR
  const registerDonor = async () => {
    if (!name || !bloodGroup || !city || !phone) {
      alert("All fields are required");
      return;
    }

    if (phone.length < 10) {
      alert("Enter valid phone number");
      return;
    }

    try {
      await axios.post("http://localhost:5000/register", {
        name,
        bloodGroup,
        city,
        phone,
      });

      alert("Donor Registered Successfully");

      setName("");
      setBloodGroup("");
      setCity("");
      setPhone("");

      getDonors();
    } catch (error) {
      console.log(error);
      alert("Registration Error");
    }
  };

  const getDonors = async () => {
    const res = await axios.get("http://localhost:5000/donors");
    setDonors(res.data);
  };

  const getId = (d) => d.donor_id || d.id;

  const deleteDonor = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/delete/${id}`);
      getDonors();
    } catch (err) {
      console.log(err);
      alert("Delete failed");
    }
  };

  const toggleAvailability = async (id, current) => {
    try {
      const newStatus = current === "Yes" ? "No" : "Yes";

      await axios.put(`http://localhost:5000/availability/${id}`, {
        available: newStatus,
      });

      getDonors();
    } catch (err) {
      console.log(err);
      alert("Toggle failed");
    }
  };

  return (
    <div className="page">
      {/* ✅ HEADER WITH USER + LOGOUT */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div>
          <h1>🩸 Blood Donation Dashboard</h1>
          <p>Welcome, {localStorage.getItem("user")}</p>
        </div>
        <button onClick={logout}>Logout</button>
      </div>

      <div className="form">
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={bloodGroup}
          onChange={(e) => setBloodGroup(e.target.value)}
        >
          <option value="">Select Blood Group</option>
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
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <button onClick={registerDonor}>Register</button>
      </div>

      <h3>Total Donors: {donors.length}</h3>
      <h3>
        Available Donors:{" "}
        {donors.filter((d) => d.available === "Yes").length}
      </h3>

      <h2>All Donors</h2>

      <div className="card-container">
        {donors.length === 0 ? (
          <p>No donors found</p>
        ) : (
          donors.map((d) => {
            const id = getId(d);

            return (
              <div className="card" key={id}>
                <h3>{d.name}</h3>
                <p>
                  {d.bloodGroup} • {d.city}
                </p>
                <p>{d.phone}</p>

                <span
                  className={
                    d.available === "Yes" ? "badge green" : "badge red"
                  }
                >
                  {d.available === "Yes"
                    ? "Available"
                    : "Not Available"}
                </span>

                <div className="actions">
                  <button
                    className="delete"
                    onClick={() => {
                      if (window.confirm("Are you sure?")) {
                        deleteDonor(id);
                      }
                    }}
                  >
                    Delete
                  </button>

                  <button
                    className="toggle"
                    onClick={() =>
                      toggleAvailability(id, d.available)
                    }
                  >
                    Toggle
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Home;