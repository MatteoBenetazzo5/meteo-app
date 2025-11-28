import { BrowserRouter, Routes, Route } from "react-router-dom"
import NavigationBar from "./components/NavigationBar"
import Home from "./pages/Home"
import Details from "./pages/Details"
import Info from "./pages/Info"
import "./App.css"

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <NavigationBar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/info" element={<Info />} />
            <Route path="/details/:city" element={<Details />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
