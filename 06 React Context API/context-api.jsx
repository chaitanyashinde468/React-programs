
import React, { createContext, useContext } from "react";

// Step 1: Create Context
const UserContext = createContext();

// Child component
function UserDetails() {
  // Step 3: Consume Context
  const user = useContext(UserContext);

  return (
    <div>
      <h2>User Details</h2>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
    </div>
  );
}

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <UserDetails />
    </div>
  );
}

function App() {
  const user = {
    name: "Chaitanya",
    role: "Software Developer"
  };

  return (
    // Step 2: Provide Context
    <UserContext.Provider value={user}>
      <Dashboard />
    </UserContext.Provider>
  );
}

export default App;

Expected output:
Dashboard

User Details
Name: Chaitanya
Role: Software Developer
