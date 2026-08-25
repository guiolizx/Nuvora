import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import TopBar from "./Topbar"
import SideBar from "./SideBar"
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <TopBar></TopBar>
        <div className="dashboard">
          <SideBar></SideBar>

          <div className='login'>
            <form>
              <h1>Login</h1>
              <div className='campo'>
                <label htmlFor="usuario">Usuario:</label>
                <input name="usuario" id="usuario" type='text'></input>
              </div>
              <div className='campo'>
                <label htmlFor="pwd">Senha:</label>
                <input name="pwd" id="pwd" type='password'></input>
              </div>
              <input type='submit' value="Entrar"></input>
            </form>

          </div>
        </div>
        
    </>
  )
}

export default App
