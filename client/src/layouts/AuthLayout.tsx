import { Outlet } from "react-router-dom"

const AuthLayout = () => {
  return (
    <div className="auth-container">
        <div className="left-content">
            <h1>Employee Management System</h1>
            <p>Welcome to the Employee Management System. Track your employees efficiently.</p>
        </div>
        
        <div className="right-content">
            {<Outlet />}
        </div>
    </div>
  )
}

export default AuthLayout