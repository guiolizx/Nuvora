import "./Topbar.css"
import { logout } from "./api";
function TopBar() {
    const tipo = localStorage.getItem("usuario_logado_tipo");
    const nome = localStorage.getItem("usuario_logado_nome");
    const token = localStorage.getItem("token");

    let cargo = "";
    if (tipo === "3") cargo = "Administrador";
    else if (tipo === "2") cargo = "Estoque";
    else if (tipo === "1") cargo = "Vendas";
    return (
        <>
            <div className="topbar">
                <div className="left">
                    {token && (
                        <h1>{cargo}: {nome}</h1>
                    )}
                </div>
                <div className="right">
                    {token && (
                        <button onClick={logout}>
                            Logout
                        </button>
                    )}

                </div>
            </div>

        </>
    )
}

export default TopBar;