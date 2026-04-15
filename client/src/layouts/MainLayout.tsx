const MainLayout = ({ children }: any) => {
  return (
    <div className="main-container">
        <div className="left-content">
            <h1>Employee Management System</h1>
            <p>Sidebar</p>
        </div>

        <div className="right-content">
            {children}
        </div>
    </div>
  )
}

export default MainLayout