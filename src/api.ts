const API_URL = import.meta.env.VITE_API_URL;
console.log("API:", API_URL);
export async function getUsuarios() {
    const response = await fetch(`${API_URL}/usuarios`);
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