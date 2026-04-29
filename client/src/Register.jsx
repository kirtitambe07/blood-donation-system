import { useState } from "react";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");

  const registerDonor = async () => {
    try {
      await axios.post("http://localhost:5000/register", {
        name,
        bloodGroup,
        city,
        phone,
      });

      alert("Donor Registered Successfully");
    } catch (error) {
      alert("Error");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Blood Donation System</h1>
        <p>Save Lives by Donating Blood ❤️</p>

        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Blood Group"
          onChange={(e) => setBloodGroup(e.target.value)}
        />

        <input
          type="text"
          placeholder="City"
          onChange={(e) => setCity(e.target.value)}
        />

        <input
          type="text"
          placeholder="Phone Number"
          onChange={(e) => setPhone(e.target.value)}
        />

        <button onClick={registerDonor}>Register Donor</button>
      </div>
    </div>
  );
}

export default Register;