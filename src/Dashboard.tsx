
import TopBar from "./Topbar";
import SideBar from "./SideBar";
import "./Dashboard.css"
import { criarUsuario, editarUsuario, getUsuarioByID, getUsuarios,removeUsuario } from "./api";
import { useEffect, useState } from "react";

function Dashboard() {

    const usuario_tipo = localStorage.getItem("usuario_logado_tipo");

    const [criarUsuarioNome, setCriarUsuarioNome] = useState("");
    const [criarUsuarioSenha, setCriarUsuarioSenha] = useState("");
    const [criarUsuarioTipo, setCriarUsuarioTipo] = useState(1);

    const [editarUsuarioNome, setEditarUsuarioNome] = useState("");
    const [editarUsuarioId, setEditarUsuarioId] = useState(1);
    const [editarUsuarioTipo, setEditarUsuarioTipo] = useState(1);

    const [removerUsuarioNome, setRemoverUsuarioNome] = useState("");
    const [removerUsuarioId, setRemoverUsuarioId] = useState(1);
    const [removerUsuarioTipo, setRemoverUsuarioTipo] = useState(1);


    type Usuario = {
        id_usuario: number;
        ds_usuario: string;
        id_tipo: number;
    }

    const [usuarios, setUsuarios] = useState<Usuario[]>([]);

    const [aba, setAba] = useState("produtos");

    useEffect(() => {
        if (aba === "usuarios" && usuario_tipo === "3") {
            carregarUsuarios();
        }
    }, [aba]);

    async function carregarUsuarios() {
        try {
            const data = await getUsuarios();
            setUsuarios(data);
        } catch (error) {
            alert((error as Error).message)
        }
    }

    async function handleCriarUsuario(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            await criarUsuario(criarUsuarioNome, criarUsuarioSenha, criarUsuarioTipo);
            setCriarUsuarioNome("")
            setCriarUsuarioSenha("")
            setCriarUsuarioTipo(1);
            await carregarUsuarios();
        } catch (error) {
            alert((error as Error).message);
        }
    }

    async function handleEditarUsuario(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            await editarUsuario(editarUsuarioId, editarUsuarioNome, editarUsuarioTipo);
            setEditarUsuarioId(0);
            setEditarUsuarioTipo(1);
            setEditarUsuarioNome("")
            await carregarUsuarios();
        } catch (error) {
            alert((error as Error).message)
        }
    }

    async function handleGetUserByID() {

        try {
            const data = await getUsuarioByID(editarUsuarioId);
            setEditarUsuarioTipo(data.id_tipo);
            setEditarUsuarioNome(data.ds_usuario);
        } catch (error) {
            alert((error as Error).message);
        }
    }

    async function handleGetUserByIDRemover() {
        

        try {
            const data = await getUsuarioByID(removerUsuarioId);
            setRemoverUsuarioTipo(data.id_tipo);
            setRemoverUsuarioNome(data.ds_usuario);
        } catch (error) {
            alert((error as Error).message);
        }
    }

    async function handleRemoveUsuario() {
        if (!confirm(`Remover o usuario ${removerUsuarioNome}?`)) {
           return;
        }
        try {
            await removeUsuario(removerUsuarioId);
            setRemoverUsuarioId(0);
            setRemoverUsuarioNome("")
            setRemoverUsuarioTipo(1)
            await carregarUsuarios();
        } catch (error){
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
                                <>
                                    <h1 className="title">Gerenciar Usuarios</h1>
                                    <div className="gUsuarios">

                                        <form className="criarUsuario" onSubmit={handleCriarUsuario}>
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

                                        <form className="EditarUsuario" onSubmit={handleEditarUsuario}>
                                            <h1 >Editar Usuario</h1>
                                            <div className="campo">
                                                <label htmlFor="id">ID:</label>
                                                <input type="number" value={editarUsuarioId} onChange={(e) => setEditarUsuarioId(Number(e.target.value))} name="id" id="id" />
                                                <button type="button" onClick={handleGetUserByID}>
                                                    Procurar
                                                </button>
                                            </div>
                                            <h2>Informacoes</h2>
                                            <div className="linha">
                                                <label htmlFor="nome">Nome:</label>
                                                <input type="text" id="nome" name="nome" value={editarUsuarioNome} onChange={(e) => setEditarUsuarioNome(e.target.value)}></input>
                                                <label htmlFor="tipo">Tipo:</label>
                                                <select
                                                    name="tipo"
                                                    id="tipo"
                                                    value={editarUsuarioTipo}
                                                    onChange={(e) => setEditarUsuarioTipo(Number(e.target.value))}
                                                >
                                                    <option value={1}>Vendedor</option>
                                                    <option value={2}>Inventário</option>
                                                    <option value={3}>Administrador</option>
                                                </select>
                                            </div>

                                            <button>Gravar</button>
                                        </form>
                                        <form className="removerUsuario">
                                            <h1>Remover Usuario</h1>
                                            <div className="campo">
                                                <label htmlFor="id">ID:</label>
                                                <input type="number" value={removerUsuarioId} onChange={(e) => setRemoverUsuarioId(Number(e.target.value))} name="id" id="id" />
                                                <button type="button" onClick={handleGetUserByIDRemover}>
                                                    Procurar
                                                </button>

                                                
                                            </div>
                                            <h2>Informacoes</h2>
                                            <div className="linha">
                                                <label htmlFor="nome">Nome:</label>
                                                <input type="text" id="nome" name="nome" disabled value={removerUsuarioNome} onChange={(e) => setRemoverUsuarioNome(e.target.value)}></input>
                                                <label htmlFor="tipo">Tipo:</label>
                                                <select disabled
                                                    name="tipo"
                                                    id="tipo"
                                                    value={removerUsuarioTipo}
                                                    onChange={(e) => setRemoverUsuarioTipo(Number(e.target.value))}
                                                >
                                                    <option value={1}>Vendedor</option>
                                                    <option value={2}>Inventário</option>
                                                    <option value={3}>Administrador</option>
                                                </select>
                                            </div>
                                            <button type="button" onClick={handleRemoveUsuario}>Remover</button>
                                        </form>
                                    </div>

                                    <div className="tabelaUsuarios">
                                        <h2>Usuarios Cadastrados</h2>

                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>ID</th>
                                                    <th>Usuario</th>
                                                    <th>Tipo</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {usuarios.map((usuario) => (
                                                    <tr key={usuario.id_usuario}>
                                                        <td>{usuario.id_usuario}</td>
                                                        <td>{usuario.ds_usuario}</td>
                                                        <td>
                                                            {usuario.id_tipo === 1 && "Vendedor"}
                                                            {usuario.id_tipo === 2 && "Inventário"}
                                                            {usuario.id_tipo === 3 && "Administrador"}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </>
                            )}
                            {aba === "gprodutos" && (
                                <div>
                                    <h1>Gerenciar Produtos</h1>

                                </div>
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