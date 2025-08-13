import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createUser } from "../features/user/userSlice";

const UserForm = () => {
  const dispatch = useDispatch();
  const { loading, error, message } = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    userType: "",
    cnic: "",
    joiningDate: "",
    status: "",
    phone: ""
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createUser(formData));
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" onChange={handleChange} placeholder="Name" />
      <input name="email" onChange={handleChange} placeholder="Email" />
      <input name="userType" onChange={handleChange} placeholder="User Type" />
      <input name="cnic" onChange={handleChange} placeholder="CNIC" />
      <input name="phone" onChange={handleChange} placeholder="Phone" />
      <input name="joiningDate" onChange={handleChange} placeholder="Joining Date" />
      <input name="status" onChange={handleChange} placeholder="Status" />
      <button type="submit" disabled={loading}>
        {loading ? "Creating..." : "Create User"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {message && <p style={{ color: "green" }}>{message}</p>}
    </form>
  );
};

export default UserForm;
