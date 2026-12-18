import './App.css'
import {NavLink, Outlet} from "react-router-dom"

function App() {

  return (
    <>
      <nav>
        <NavLink to ="/" >home</NavLink>
        <NavLink to="/coffee" >coffee</NavLink>
        <NavLink to="/StatusPizza">StatusPizza</NavLink>
      </nav>
      <Outlet />
    </>
  )
}

export default App
