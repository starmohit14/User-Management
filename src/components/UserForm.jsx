import { useState, useEffect } from "react";

const UserForm = ({ initialValues, onSubmit }) => {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (initialValues) setUser(initialValues);
  }, [initialValues]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(user);
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <label>Name:</label>
      <input name="name" value={user.name} onChange={handleChange} required />
      
      <label>Email:</label>
      <input name="email" type="email" value={user.email} onChange={handleChange} required />
      
      <label>Phone:</label>
      <input name="phone" value={user.phone} onChange={handleChange} required />
      
      <button type="submit">Submit</button>
    </form>
  );
};

export default UserForm;
