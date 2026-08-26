
import TopBar from "./Topbar";
import SideBar from "./SideBar";
import "./Dashboard.css"
import { criarUsuario, logout } from "./api";
import { useState } from "react";

function Dashboard() {
    const usuario_nome = localStorage.getItem("usuario_logado_nome");
    const usuario_tipo = localStorage.getItem("usuario_logado_tipo");

    const [criarUsuarioNome, setCriarUsuarioNome] = useState("");
    const [criarUsuarioSenha, setCriarUsuarioSenha] = useState("");
    const [criarUsuarioTipo, setCriarUsuarioTipo] = useState(1);

    const [aba, setAba] = useState("produtos");

    async function handleCriarUsuario(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            await criarUsuario(criarUsuarioNome, criarUsuarioSenha, criarUsuarioTipo);
            setCriarUsuarioNome("")
            setCriarUsuarioSenha("")
            setCriarUsuarioTipo(1);
        } catch (error) {
            alert((error as Error).message);
        }
    }

    if (usuario_tipo === "3") {
        return (
            <>
                <TopBar></TopBar>
                <div className="dashboard">
                    <SideBar></SideBar>

                    <div className="desktop">
                        <div className="tabs">
                            <button onClick={() => setAba("produtos")}>Consultar Produtos</button>
                            <button onClick={() => setAba("vendas")}>Vendas</button>
                            <button onClick={() => setAba("usuarios")}>Gerenciar Usuarios</button>
                            <button onClick={() => setAba("gprodutos")}>Gerenciar Produtos</button>
                        </div>

                        <div className="conteudo">
                            {aba === "vendas" && (
                                <h1>Vendas</h1>
                            )}

                            {aba === "produtos" && (
                                <h1>Consultar Produtos</h1>
                            )}
                            {aba === "usuarios" && (
                                <form onSubmit={handleCriarUsuario}>
                                    <h1 >Criar Usuario</h1>
                                    <div className='campo'>
                                        <label htmlFor="usuario">Usuario:</label>
                                        <input name="usuario" id="usuario" type='text' value={criarUsuarioNome} onChange={(e) => setCriarUsuarioNome(e.target.value)}></input>
                                    </div>
                                    <div className='campo'>
                                        <label htmlFor="pwd">Senha:</label>
                                        <input name="pwd" id="pwd" type='password' value={criarUsuarioSenha} onChange={(e) => setCriarUsuarioSenha(e.target.value)}></input>
                                    </div>
                                    <div className='campo'>
                                        <label htmlFor="tipo">Tipo:</label>
                                        <select
                                            name="tipo"
                                            id="tipo"
                                            value={criarUsuarioTipo}
                                            onChange={(e) => setCriarUsuarioTipo(Number(e.target.value))}
                                        >
                                            <option value={1}>Vendedor</option>
                                            <option value={2}>Inventário</option>
                                            <option value={3}>Administrador</option>
                                        </select>
                                    </div>
                                    <input type='submit' value="Criar Usuario"></input>
                                </form>
                            )}
                            {aba === "gprodutos" && (
                                <h1>Gerenciar Produtos</h1>
                            )}
                        </div>


                    </div>
                </div>
            </>
        )
    } else if (usuario_tipo === "2") {
        return (
            <>
                <TopBar></TopBar>
                <div className="dashboard">
                    <SideBar></SideBar>
                    <div className="desktop">

                        <div className="tabs">
                            <button onClick={() => setAba("produtos")}>Consultar Produtos</button>
                            <button onClick={() => setAba("gprodutos")}>Gerenciar Produtos</button>
                        </div>

                        <div className="conteudo">
                            {aba === "produtos" && (
                                <h1>Consultar Produtos</h1>
                            )}
                            {aba === "gprodutos" && (
                                <h1>Gerenciar Produtos</h1>
                            )}
                        </div>
                    </div>
                </div>

            </>
        )
    } else if (usuario_tipo === "1") {
        return (
            <>
                <TopBar></TopBar>
                <div className="dashboard">
                    <SideBar></SideBar>
                    <div className="desktop">
                        <div className="tabs">
                            <button onClick={() => setAba("produtos")}>Consultar Produtos</button>
                            <button onClick={() => setAba("vendas")}>Vendas</button>
                        </div>

                        <div className="conteudo">
                            {aba === "vendas" && (
                                <h1>Vendas</h1>
                            )}

                            {aba === "produtos" && (
                                <h1>Consultar Produtos</h1>
                            )}
                        </div>
                    </div>
                </div>
            </>
        )
    } else {
        return (
            <h1>TIPO DE USUARIO INVALIDO!!</h1>
        )
    }
}

export default Dashboard;