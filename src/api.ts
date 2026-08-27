const API_URL = import.meta.env.VITE_API_URL;
console.log("API:", API_URL);
export async function getUsuarios() {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/usuarios`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message);
    }

    return data;
}
export async function getProdutos() {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/produtos`,{
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.json();
}

export async function login (
    ds_usuario: string,
    ds_senha: string
) {
    const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            ds_usuario,
            ds_senha
        })
    });

    const data = await response.json();

    if(!response.ok) {
        throw new Error(data.message)
    }

    return data;
}

export async function getUsuarioByID(id: number){
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/usuarios/${id}`, {
        headers: {
            Authorization: `Bearer: ${token}`
        }
    });

    const data = await response.json();

    if(!response.ok) {
        
        throw new Error(data.message);
    }

    return data;
}

export async function criarUsuario(
    ds_usuario: string,
    ds_senha: string,
    id_tipo: number
) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/usuarios`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            ds_usuario,
            ds_senha,
            id_tipo
        })
    });
    const data = await response.json();

    if(!response.ok){
        throw new Error(data.message);
    }

    return data;
}

export async function editarUsuario(
    id: number,
    ds_usuario: string,
    id_tipo: number
) {
    const token = localStorage.getItem("token");

    const response = await fetch(`${API_URL}/usuarios/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            ds_usuario,
            id_tipo
        })
    });
    const data = await response.json();

    if(!response.ok){
        throw new Error(data.message);
        
    }

    return data;
}

export async function removeUsuario(id: number){
    const token = localStorage.getItem("token");
    const response = await fetch(`${API_URL}/usuarios/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const data = await response.json();

    if(!response.ok) {
        
        throw new Error(data.message);
    }

    return data;
}


export function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario_logado_tipo");
    localStorage.removeItem("usuario_logado_nome");
    localStorage.removeItem("logado");

    window.location.reload();
}