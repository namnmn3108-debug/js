import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { TodoProvider } from "./contexts/TodoContext";
import AppRoutes from "./routes/AppRoutes";
import "./styles/App.css";

function App() {
  return (
    <AuthProvider>
      <TodoProvider>
        <Router>
          <div className="App">
            <AppRoutes />
          </div>
        </Router>
      </TodoProvider>
    </AuthProvider>
  );
}

export default App;
