import React, { useState } from "react";

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    gender: "",
    course: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted!\n" + JSON.stringify(formData, null, 2));
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      mobile: "",
      gender: "",
      course: ""
    });
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required /><br/><br/>
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required /><br/><br/>
        <input name="mobile" placeholder="Mobile" value={formData.mobile} onChange={handleChange} required /><br/><br/>

        <label>Gender: </label>
        <input type="radio" name="gender" value="Male" onChange={handleChange}/> Male
        <input type="radio" name="gender" value="Female" onChange={handleChange}/> Female
        <br/><br/>

        <select name="course" value={formData.course} onChange={handleChange} required>
          <option value="">Select Course</option>
          <option value="B.Tech">B.Tech</option>
          <option value="BCA">BCA</option>
          <option value="MCA">MCA</option>
        </select>
        <br/><br/>

        <button type="submit">Submit</button>
        <button type="button" onClick={handleReset} style={{marginLeft:"10px"}}>Reset</button>
      </form>
    </div>
  );
}
