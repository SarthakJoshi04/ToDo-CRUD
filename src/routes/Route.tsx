import { Routes, Route } from "react-router-dom";
import Todo from "../pages/Todo";
import Signup from "../pages/Signup";
import Login from "../pages/Login";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/todo" element={<Todo />} />
    </Routes>
  );
}
