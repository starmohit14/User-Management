import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchUsers, updateUser, createUser } from "../api";
import UserForm from "../components/UserForm";

const UserEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialValues, setInitialValues] = useState(null);

  useEffect(() => {
    if (id) {
      fetchUsers()
        .then((res) => {
          const user = res.data.find((u) => u.id === parseInt(id));
          setInitialValues(user);
        })
        .catch(() => alert("Failed to fetch user data"));
    }
  }, [id]);

  const handleSubmit = async (user) => {
    try {
      if (id) {
        await updateUser(id, user);
        alert("User updated successfully!");
      } else {
        await createUser(user);
        alert("User created successfully!");
      }
      navigate("/");
    } catch {
      alert("Failed to submit user data");
    }
  };

  return (
    <div>
      <h1>{id ? "Edit User" : "Create User"}</h1>
      <UserForm initialValues={initialValues} onSubmit={handleSubmit} />
    </div>
  );
};

export default UserEdit;
