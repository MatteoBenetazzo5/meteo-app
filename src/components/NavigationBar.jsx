import { Navbar, Container, Nav } from "react-bootstrap"
import { NavLink } from "react-router-dom"

function NavigationBar() {
  return (
    <Navbar expand="md" className="navbar-glass fixed-top">
      <Container>
        {/* LOGO APPLE METEO */}
        <Navbar.Brand className="d-flex align-items-center text-white">
          <img
            src="./src/assets/LOGO APPLE METEO.png"
            alt="logo meteo"
            className="logo-img me-2"
          />
          <span className="fw-semibold">Apple Meteo</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-nav" className="border-0" />
        <Navbar.Collapse id="main-nav">
          <Nav className="ms-auto">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/info"
              className={({ isActive }) =>
                isActive ? "nav-link active-link" : "nav-link"
              }
            >
              Info
            </NavLink>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default NavigationBar
