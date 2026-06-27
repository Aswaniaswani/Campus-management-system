import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {
    return (
        <div
            className="d-flex"
            style={{
                minHeight: "100vh",
                backgroundColor: "#f4f6f9"
            }}
        >
            {/* Sidebar */}
            <div
                style={{
                    width: "250px",
                    position: "fixed",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    zIndex: 1000
                }}
            >
                <Sidebar />
            </div>

            {/* Main Content */}
            <div
                style={{
                    marginLeft: "250px",
                    width: "calc(100% - 250px)"
                }}
            >
                {/* Navbar */}
                <div
                    style={{
                        position: "sticky",
                        top: 0,
                        zIndex: 999,
                        background: "#fff"
                    }}
                >
                    <Navbar />
                </div>

                {/* Page Content */}
                <div
                    className="container-fluid p-4"
                    style={{
                        minHeight: "100vh"
                    }}
                >
                    {children}
                </div>
            </div>
        </div>
    );
}

export default Layout;