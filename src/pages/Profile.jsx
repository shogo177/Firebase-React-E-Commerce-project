import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";

export default function ProfilePage() {
  const { currentUser, getUserData, updateUserData, deleteUser } = useAuth();
  const [profile, setProfile] = useState({ name: "", address: "" });

  useEffect(() => {
    async function loadProfile() {
      if (!currentUser) return;
      const data = await getUserData(currentUser.uid);
      setProfile(data || { name: "", address: "" });
    }
    loadProfile();
  }, [currentUser]);

  async function handleUpdate() {
    await updateUserData(currentUser.uid, profile);
    alert("Profile updated!");
  }

  async function handleDelete() {
    if (window.confirm("Delete your account?")) {
      await deleteUser(currentUser.uid);
      alert("Account deleted!");
    }
  }

  return (
    <div>
      <h2>User Profile</h2>
      <input
        type="text"
        placeholder="Name"
        value={profile.name}
        onChange={e => setProfile({ ...profile, name: e.target.value })}
      /><br/>
      <input
        type="text"
        placeholder="Address"
        value={profile.address}
        onChange={e => setProfile({ ...profile, address: e.target.value })}
      /><br/>
      <button onClick={handleUpdate}>Update Profile</button>
      <button onClick={handleDelete}>Delete Account</button>
    </div>
  );
}
