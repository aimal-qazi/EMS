import { BrowserRouter, Route, Routes } from "react-router-dom"
import AuthLayout from "../layouts/AuthLayout"
import Login from "../pages/Login"
import Register from "../pages/Register"
import ProtectedRoute from "./ProtectedRoute"
import MainLayout from "../layouts/MainLayout"

const AppRoute = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route element={<AuthLayout />}>
                <Route element={<Login />} path="/login" />
                <Route element={<Register />} path="/register" />
            </Route>
            <Route element={<ProtectedRoute />}>
                <Route element={<MainLayout />}>
                    <Route element={<h1>Dashboard</h1>} path="/dashboard" />
                </Route>
            </Route>
        </Routes>
    </BrowserRouter>
  )
}

export default AppRoute