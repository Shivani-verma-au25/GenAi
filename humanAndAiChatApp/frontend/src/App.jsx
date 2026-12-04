import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Dashboard from "./features/chats/pages/Dashboard";
import Register from "./features/auth/pages/Register";
import Login from "./features/auth/pages/Login";

import { useAuth } from "./features/auth/hooks/useAuth.hook";
import ProtectedRoutes from "./features/components/ProtectedRoutes";
import PublicRoutes from "./features/components/PublicRoutes";
import toast, { Toaster } from "react-hot-toast";

function App() {

  const { handleGetme } = useAuth();  

  useEffect(() => {
    const checkUser = async () => {
      try {
        await handleGetme();
      } catch (error) {
        console.log("User is not authenticated");
      }
    };

    checkUser();
  }, []);

  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        {/* public routes */}
        <Route element={<PublicRoutes/>}>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
        </Route>

        {/* Protected Routes */}
        <Route element={<ProtectedRoutes />}>
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />

      </Routes>
      <Toaster
        position="top-right"
        reverseOrder={false}
      />
    </BrowserRouter>
  );
}

export default App;
