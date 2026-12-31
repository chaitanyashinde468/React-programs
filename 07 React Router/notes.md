# Topic 07 – React Router

## 1. What is React Router?

React Router is a routing library used in React applications to handle navigation between different pages or views without reloading the entire browser page.

It allows us to map URLs to specific React components.

### Example

- `/login` – Login page
- `/dashboard` – Dashboard page
- `/campaigns` – Campaign listing
- `/campaigns/create` – Create campaign
- `/profile` – User profile

## 2. Why do we use React Router?

React Router helps us:

- Navigate between different pages.
- Avoid full-page reloads during navigation.
- Handle dynamic URL parameters.
- Create nested routes.
- Implement protected routes.
- Manage navigation programmatically.

## 3. Installation

For a modern React application:

```bash
npm install react-router
```

For projects using React Router v6, imports are commonly made from `react-router-dom`.

## 4. Important React Router Components and Hooks

| Component / Hook | Description |
|---|---|
| BrowserRouter | Enables browser-based routing using the History API. |
| Routes | Groups and matches route definitions. |
| Route | Maps a URL path to a React component. |
| Link | Navigates to another route without a full-page reload. |
| NavLink | Similar to Link, but provides active-route information. |
| useNavigate() | Navigates programmatically. |
| useParams() | Accesses dynamic URL parameters. |
| useLocation() | Provides information about the current URL and location. |
| Outlet | Renders the matching child route inside a parent route. |

## 5. BrowserRouter

BrowserRouter is used to enable routing in a React application.

It uses the browser History API to keep the UI synchronized with the URL.

Example:

```jsx
import { BrowserRouter } from "react-router";

function App() {
  return (
    <BrowserRouter>
      {/* Application routes */}
    </BrowserRouter>
  );
}

export default App;
```

## 6. Routes and Route

- Routes groups route definitions.
- Route defines which component should render for a particular URL.

Example:

```jsx
import { Routes, Route } from "react-router";

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<About />} />
  <Route path="/dashboard" element={<Dashboard />} />
</Routes>
```

## 7. Link vs NavLink

### Link

Link is used to navigate between routes without reloading the entire page.

```jsx
import { Link } from "react-router";

<Link to="/dashboard">Dashboard</Link>
```

### NavLink

NavLink is similar to Link but also provides information about whether the link matches the active route.

```jsx
import { NavLink } from "react-router";

<NavLink
  to="/dashboard"
  className={({ isActive }) =>
    isActive ? "active" : ""
  }
>
  Dashboard
</NavLink>
```

### Difference

- Link is used for normal navigation.
- NavLink is useful for navigation menus where the active page needs to be highlighted.

## 8. useNavigate()

useNavigate is a React Router Hook used for programmatic navigation.

It is useful after login, form submission, logout or other user actions.

Example:

```jsx
import { useNavigate } from "react-router";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Login API success
    navigate("/dashboard");
  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}
```

We can also navigate backwards:

```jsx
navigate(-1);
```

Or replace the current history entry:

```jsx
navigate("/login", { replace: true });
```

## 9. Dynamic Routes and useParams()

Dynamic routes allow us to pass values through the URL.

Example:

```jsx
<Route
  path="/campaigns/:id"
  element={<CampaignDetails />}
/>
```

For URL:

```text
/campaigns/101
```

We can retrieve the ID using useParams():

```jsx
import { useParams } from "react-router";

function CampaignDetails() {
  const { id } = useParams();

  return <h2>Campaign ID: {id}</h2>;
}
```

Output:

```text
Campaign ID: 101
```

Other examples:

- `/users/:userId`
- `/products/:productId`
- `/campaigns/:campaignId`

## 10. useLocation()

useLocation() provides information about the current URL.

Example:

```jsx
import { useLocation } from "react-router";

function CurrentPage() {
  const location = useLocation();

  return <p>Current path: {location.pathname}</p>;
}
```

If the URL is `/dashboard`, output:

```text
Current path: /dashboard
```

It can also provide access to search parameters, hash and navigation state.

## 11. Nested Routes and Outlet

Nested routes allow us to define child routes inside a parent route.

Outlet renders the matching child route inside the parent component.

Example:

```jsx
import {
  Routes,
  Route,
  Outlet,
  Link
} from "react-router";

function DashboardLayout() {
  return (
    <div>
      <h2>Dashboard Layout</h2>

      <Link to="profile">Profile</Link>
      {" | "}
      <Link to="settings">Settings</Link>

      <Outlet />
    </div>
  );
}

function Profile() {
  return <h3>Profile Page</h3>;
}

function Settings() {
  return <h3>Settings Page</h3>;
}

function App() {
  return (
    <Routes>
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;
```

URLs:

- `/dashboard/profile`
- `/dashboard/settings`

The DashboardLayout remains visible while the child route changes.

## 12. Protected Routes

Protected routes restrict access to certain pages based on authentication or authorization.

Example:

```jsx
import { Navigate, Outlet } from "react-router";

function ProtectedRoute() {
  const isAuthenticated = true;

  return isAuthenticated
    ? <Outlet />
    : <Navigate to="/login" replace />;
}
```

Usage:

```jsx
<Routes>
  <Route path="/login" element={<Login />} />

  <Route element={<ProtectedRoute />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/profile" element={<Profile />} />
  </Route>
</Routes>
```

Important:

- Navigate redirects users to another route.
- Outlet renders the matched child route.
- In a real application, authentication should be based on trusted application state and server-side authorization.
- Hiding a route in the frontend does not secure the backend API.

## 13. Link vs useNavigate()

| Link | useNavigate() |
|---|---|
| Used for navigation through UI links. | Used for programmatic navigation. |
| Navigation happens when the user clicks the link. | Navigation can happen after an event or business operation. |
| Does not require a function call. | Returns a navigation function. |
| Suitable for menus and page links. | Suitable for login, logout and form submission flows. |

## 14. Real-world usage in Revamp LN

Example routes:

| Route | Component |
|---|---|
| `/login` | Login |
| `/dashboard` | Dashboard |
| `/campaigns` | CampaignList |
| `/campaigns/create` | CreateCampaign |
| `/campaigns/:id` | CampaignDetails |
| `/profile` | UserProfile |

Practical usage:

- Link / NavLink: Sidebar navigation.
- useNavigate: Redirect after successful login or campaign creation.
- useParams: Read campaign ID from the URL.
- Outlet: Render campaign pages inside a shared layout.
- ProtectedRoute: Restrict access to authenticated users.

---

# Interview Questions and Answers

## Q1. What is React Router?

React Router is a routing library used to handle navigation between different pages or views in a React application without reloading the entire browser page.

## Q2. Why do we use React Router?

We use React Router to manage navigation, dynamic routes, nested routes and protected routes in a React application.

## Q3. What is the difference between BrowserRouter, Routes and Route?

- BrowserRouter enables browser-based routing.
- Routes groups and matches route definitions.
- Route maps a URL path to a React component.

## Q4. What is the difference between Link and NavLink?

Both are used for navigation without full-page reloads.

NavLink additionally provides active-route information, which is useful for highlighting the current navigation item.

## Q5. What is useNavigate()?

useNavigate() is a React Router Hook used for programmatic navigation.

Example: After successful login, we can redirect the user to the dashboard.

## Q6. What is useParams()?

useParams() is used to access dynamic parameters from the current URL.

Example: In `/campaigns/101`, useParams() can retrieve the campaign ID `101`.

## Q7. What is useLocation()?

useLocation() returns information about the current URL, including pathname, search and hash.

## Q8. What are nested routes?

Nested routes allow child routes to be defined inside a parent route. They help organise related pages under a common layout.

## Q9. What is Outlet?

Outlet is a component used in nested routing to render the matching child route inside its parent layout.

## Q10. What are protected routes?

Protected routes restrict access to pages based on authentication or authorization.

For example, only authenticated users should access the dashboard.

## Q11. What is the difference between Link and useNavigate()?

Link is suitable for navigation through clickable UI elements, whereas useNavigate() is useful when navigation needs to happen programmatically after an event or operation.

## Q12. How would you implement routing in a real-world application?

I would configure BrowserRouter at the application root, define routes using Routes and Route, use Link or NavLink for navigation, use useParams for dynamic URLs, and use nested and protected routes where required.

I would also ensure that backend APIs independently validate authentication and permissions.
