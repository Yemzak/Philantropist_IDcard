import React, { useState, useEffect } from "react";
import IdCard from "./IdCard";
import "./App.css";

function App() {
  const [data, setData] = useState({
    name: "",
    dob: "",
    blood: "",
    cin: "",
    iss: "",
    exp: "",
    image: "/phil_sample.jpg",
    background: "/phil_sample.jpg",
    rightText: "",
    rightImage: null
  });

  // Load saved data from localStorage so entries persist permanently
  useEffect(() => {
    try {
      const saved = localStorage.getItem("philanthropist-id-data");
      if (saved) setData(JSON.parse(saved));
    } catch (e) {
      // ignore parse errors
    }
  }, []);

  // Persist data on change
  useEffect(() => {
    try {
      localStorage.setItem("philanthropist-id-data", JSON.stringify(data));
    } catch (e) {
      // ignore storage errors
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "iss") {
      // set expiry exactly one year after issue
      if (!value) {
        setData({ ...data, iss: "", exp: "" });
        return;
      }
      const issDate = new Date(value);
      const expDate = new Date(issDate);
      expDate.setFullYear(expDate.getFullYear() + 1);
      const expStr = expDate.toISOString().slice(0, 10);
      setData({ ...data, iss: value, exp: expStr });
      return;
    }

    setData({ ...data, [name]: value });
  };

  const uploadImage = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setData({ ...data, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const uploadRightImage = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setData({ ...data, rightImage: reader.result });
    };
    reader.readAsDataURL(file);
  };

  const generateCIN = () => {
    const id = Math.floor(100000 + Math.random() * 900000);
    setData({ ...data, cin: "PHIL-" + id });
  };

  return (
    <div className="container">
      <div className="form">
        <h2>Philanthropist ID Generator</h2>

        <input name="name" placeholder="Name" value={data.name} onChange={handleChange} />
        <input name="dob" type="date" value={data.dob} onChange={handleChange} />
        <input name="blood" placeholder="Blood Group" value={data.blood} onChange={handleChange} />

        <div className="cinRow">
          <input name="cin" value={data.cin} placeholder="CIN" onChange={handleChange} />
          <button onClick={generateCIN}>Generate CIN</button>
        </div>

        <label>Issue Date</label>
        <input name="iss" type="date" value={data.iss} onChange={handleChange} />

        <label>Expiry Date</label>
        <input name="exp" type="date" value={data.exp} onChange={handleChange} />

        <label>Upload Photo</label>
        <input type="file" accept="image/*" onChange={uploadImage}/>
          <div style={{marginBottom:8}}>
            <button type="button" onClick={() => setData(prev => ({ ...prev, image: "/phil_sample.jpg" }))}>
              Use phil_sample as Photo
            </button>
          </div>

        <label>Right-side text</label>
        <input name="rightText" placeholder="Text to show on right" value={data.rightText} onChange={handleChange} />

        <label>Right-side image (optional)</label>
        <input type="file" accept="image/*" onChange={uploadRightImage} />
      </div>

      <IdCard data={data}/>
    </div>
  );
}

export default App;