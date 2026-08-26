import React, { useState } from 'react'

import './App.css'
import TopBar from "./Topbar"
import SideBar from "./SideBar"
import Dashboard from './Dashboard'
import { getUsuarios,login } from './api'
function App() {
  const [usuario,setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [usuarioLogado, setUsuarioLogado] = useState(
    () => localStorage.getItem("usuario_logado_nome") ?? ""
  );


  async function handleLogin(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();

    try{
      const data = await login(usuario,senha);

      localStorage.setItem("token", data.token);

      setUsuarioLogado(data.usuario.ds_usuario)
      localStorage.setItem("usuario_logado_tipo",String(data.usuario.id_tipo));
      localStorage.setItem("usuario_logado_nome",data.usuario.ds_usuario);
      localStorage.setItem("logado","1")
    } catch(error) { 
      alert((error as Error).message);
    }
  }

  if (usuarioLogado) {
    return <Dashboard></Dashboard>
  }

  return (
    <>
        <TopBar></TopBar>
        <div className="dashboard">
          <SideBar></SideBar>

          <div className='login'>
            <form onSubmit={handleLogin}>
              <h1 >Login</h1>
              <div className='campo'>
                <label htmlFor="usuario">Usuario:</label>
                <input name="usuario" id="usuario" type='text' value={usuario} onChange={(e)=> setUsuario(e.target.value)}></input>
              </div>
              <div className='campo'>
                <label htmlFor="pwd">Senha:</label>
                <input name="pwd" id="pwd" type='password' value={senha} onChange={(e)=> setSenha(e.target.value)}></input>
              </div>
              <input type='submit' value="Entrar"></input>
            </form>

          </div>
        </div>
        
    </>
  )
}

export default App
