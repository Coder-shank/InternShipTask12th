import React from "react";
import useAuth from "../hooks/useAuth";

const Profile = () => {
  const { user } = useAuth();
  return <div>Profile Page: <br></br>  Name: {user?.name} <br></br>  Email :{user?.email}</div>;
};

export default Profile;
