import { useEffect, useState } from "react";

import {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
} from "./services/usersApi";

import Loading from "./components/Loading";
import Alert from "./components/Alert";
import UserForm from "./components/UserForm";

import "./App.css";

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [usuarioEditar, setUsuarioEditar] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    cargarUsuarios();
  }, []);

  async function cargarUsuarios() {
    try {
      setCargando(true);
      setError("");

      const datos = await obtenerUsuarios();

      const telefonosParaguay = [
        "+595 981 234 567",
        "+595 982 345 678",
        "+595 983 456 789",
        "+595 984 567 890",
        "+595 985 678 901",
        "+595 986 789 012",
        "+595 971 890 123",
        "+595 972 901 234",
        "+595 973 012 345",
        "+595 974 123 456"
      ];

      const usuariosAdaptados = datos.map(
        (usuario, indice) => ({
          ...usuario,
          phone: telefonosParaguay[indice]
        })
      );

      setUsuarios(usuariosAdaptados);
    } catch (error) {
      setError(error.message);
    } finally {
      setCargando(false);
    }
  }

  async function manejarCrearUsuario(usuario) {
    try {
      setError("");
      setMensaje("");

      const nuevoUsuario = await crearUsuario(usuario);

      const usuarioCompleto = {
        ...usuario,
        id: Date.now(),
        apiId: nuevoUsuario.id
      };

      setUsuarios((usuariosActuales) => [
        usuarioCompleto,
        ...usuariosActuales
      ]);

      setMensaje("Usuario agregado correctamente.");
    } catch (error) {
      setError(error.message);
      throw error;
    }
  }

  async function manejarActualizarUsuario(
    id,
    usuarioActualizado
  ) {
    try {
      setError("");
      setMensaje("");

      if (id >= 1 && id <= 10) {
        await actualizarUsuario(id, usuarioActualizado);
      }

      setUsuarios((usuariosActuales) =>
        usuariosActuales.map((usuario) =>
          usuario.id === id
            ? {
                ...usuario,
                ...usuarioActualizado,
                address: {
                  ...usuario.address,
                  city: usuarioActualizado.city
                }
              }
            : usuario
        )
      );

      setUsuarioEditar(null);
      setMensaje("Usuario actualizado correctamente.");
    } catch (error) {
      setError(error.message);
      throw error;
    }
  }

  async function manejarEliminarUsuario(id) {
    const confirmar = window.confirm(
      "¿Seguro que deseas eliminar este usuario?"
    );

    if (!confirmar) {
      return;
    }

    try {
      setError("");
      setMensaje("");

      if (id >= 1 && id <= 10) {
        await eliminarUsuario(id);
      }

      setUsuarios((usuariosActuales) =>
        usuariosActuales.filter(
          (usuario) => usuario.id !== id
        )
      );

      if (usuarioEditar?.id === id) {
        setUsuarioEditar(null);
      }

      setMensaje("Usuario eliminado correctamente.");
    } catch (error) {
      setError(error.message);
    }
  }

  function seleccionarUsuarioParaEditar(usuario) {
    setUsuarioEditar(usuario);
    setMensaje("");
    setError("");

    window.scrollTo({
      top: 190,
      behavior: "smooth"
    });
  }

  const usuariosFiltrados = usuarios.filter((usuario) => {
    const texto = busqueda.toLowerCase().trim();

    const ciudad =
      usuario.address?.city ||
      usuario.city ||
      "";

    return (
      usuario.name.toLowerCase().includes(texto) ||
      usuario.email.toLowerCase().includes(texto) ||
      usuario.phone.toLowerCase().includes(texto) ||
      ciudad.toLowerCase().includes(texto)
    );
  });

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">
            Panel administrativo
          </p>

          <h1>UserHub</h1>

          <p>
            Administra usuarios consumiendo una API REST
            con React.
          </p>
        </div>

        <div className="contador">
          <strong>{usuarios.length}</strong>
          <span>usuarios</span>
        </div>
      </header>

      <main className="app-main">
        <Alert
          tipo="error"
          mensaje={error}
          onClose={() => setError("")}
        />

        <Alert
          tipo="exito"
          mensaje={mensaje}
          onClose={() => setMensaje("")}
        />

        <UserForm
          usuarioEditar={usuarioEditar}
          onCrear={manejarCrearUsuario}
          onActualizar={manejarActualizarUsuario}
          onCancelar={() => setUsuarioEditar(null)}
        />

        {cargando ? (
          <Loading />
        ) : (
          <section className="panel">
            <div className="panel-heading">
              <div>
                <p className="panel-eyebrow">
                  Registros obtenidos
                </p>

                <h2>Usuarios registrados</h2>
              </div>

              <span className="panel-count">
                {usuariosFiltrados.length} registros
              </span>
            </div>

            <div className="buscador">
              <input
                type="search"
                placeholder="Buscar por nombre, correo, teléfono o ciudad..."
                value={busqueda}
                onChange={(evento) =>
                  setBusqueda(evento.target.value)
                }
              />
            </div>

            {usuariosFiltrados.length === 0 ? (
              <div className="empty-state">
                <h3>No se encontraron usuarios</h3>

                <p>
                  Prueba con otro nombre, correo,
                  teléfono o ciudad.
                </p>
              </div>
            ) : (
              <div className="tabla-responsive">
                <table>
                  <thead>
                    <tr>
                      <th>Nombre</th>
                      <th>Correo</th>
                      <th>Teléfono</th>
                      <th>Ciudad</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>

                  <tbody>
                    {usuariosFiltrados.map((usuario) => (
                      <tr key={usuario.id}>
                        <td>
                          <strong className="user-name">
                            {usuario.name}
                          </strong>
                        </td>

                        <td>{usuario.email}</td>

                        <td>{usuario.phone}</td>

                        <td>
                          {usuario.address?.city ||
                            usuario.city ||
                            "Sin ciudad"}
                        </td>

                        <td>
                          <div className="acciones">
                            <button
                              type="button"
                              className="btn-editar"
                              onClick={() =>
                                seleccionarUsuarioParaEditar(
                                  usuario
                                )
                              }
                            >
                              Editar
                            </button>

                            <button
                              type="button"
                              className="btn-eliminar"
                              onClick={() =>
                                manejarEliminarUsuario(
                                  usuario.id
                                )
                              }
                            >
                              Eliminar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;