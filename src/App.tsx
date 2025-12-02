import AppRoutes from "./routes/Route";
import "./App.css";
import { AuthProvider } from "./context/AuthProvider";

export default function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen flex flex-col">
        <AppRoutes />
      </div>
    </AuthProvider>
  );
}

// npx json-server --watch db.json --port 3000
