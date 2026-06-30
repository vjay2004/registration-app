import { useState } from "react";
import Button from "./Button";
import "./../styles/Form.css";

function RegistrationForm() {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  // ✅ ONLY ONE handleChange
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName) newErrors.firstName = "First name required";
    if (!formData.lastName) newErrors.lastName = "Last name required";
    if (!formData.email.includes("@")) newErrors.email = "Invalid email";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Registration Successful!");
    }
  };

  const handleClear = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      password: ""
    });
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit} className="form">

      <input name="firstName" placeholder="First Name" onChange={handleChange} />
      <p>{errors.firstName}</p>

      <input name="lastName" placeholder="Last Name" onChange={handleChange} />
      <p>{errors.lastName}</p>

      <input name="email" placeholder="Email" onChange={handleChange} />
      <p>{errors.email}</p>

      <input type="password" name="password" placeholder="Password" onChange={handleChange} />
      <p>{errors.password}</p>

      <Button text="Register" type="submit" />
      <Button text="Clear" type="button" onClick={handleClear} />

    </form>
  );
}

export default RegistrationForm;