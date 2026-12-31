
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams
} from "react-router";

function Home() {
  return <h2>Welcome to Home Page</h2>;
}

function About() {
  return <h2>About Us Page</h2>;
}

function CampaignDetails() {
  const { id } = useParams();

  return <h2>Campaign ID: {id}</h2>;
}

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Dashboard Page</h2>

      <button onClick={() => navigate("/about")}>
        Go to About
      </button>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>{" | "}
        <Link to="/about">About</Link>{" | "}
        <Link to="/dashboard">Dashboard</Link>{" | "}
        <Link to="/campaigns/101">Campaign 101</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route
          path="/campaigns/:id"
          element={<CampaignDetails />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
