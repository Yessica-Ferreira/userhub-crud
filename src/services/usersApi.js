const API_URL = "https://jsonplaceholder.typicode.com/users";

export async function obtenerUsuarios() {
    const respuesta = await fetch(API_URL);

    if (!respuesta.ok) {
        throw new Error("No se pudieron cargar los usuarios.");
    }

    return respuesta.json();
}

export async function crearUsuario(usuario) {
    const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    });

    if (!respuesta.ok) {
        throw new Error("No se pudo crear el usuario.");
    }

    return respuesta.json();
}

export async function actualizarUsuario(id, usuario) {
    const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(usuario)
    });

    if (!respuesta.ok) {
        throw new Error("No se pudo actualizar el usuario.");
    }

    return respuesta.json();
}

export async function eliminarUsuario(id) {
    const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!respuesta.ok) {
        throw new Error("No se pudo eliminar el usuario.");
    }

    return true;
}