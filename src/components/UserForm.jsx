import { useEffect, useState } from "react";

const estadoInicial = {
  name: "",
  email: "",
  phone: "",
  city: ""
};

function UserForm({
  usuarioEditar,
  onCrear,
  onActualizar,
  onCancelar
}) {
  const [formulario, setFormulario] = useState(estadoInicial);
  const [errores, setErrores] = useState({});
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (usuarioEditar) {
      setFormulario({
        name: usuarioEditar.name || "",
        email: usuarioEditar.email || "",
        phone: usuarioEditar.phone || "",
        city:
          usuarioEditar.address?.city ||
          usuarioEditar.city ||
          ""
      });
    } else {
      setFormulario(estadoInicial);
    }

    setErrores({});
  }, [usuarioEditar]);

  function manejarCambio(evento) {
    const { name, value } = evento.target;

    setFormulario((datosActuales) => ({
      ...datosActuales,
      [name]: value
    }));

    setErrores((erroresActuales) => ({
      ...erroresActuales,
      [name]: ""
    }));
  }

  function validarFormulario() {
    const nuevosErrores = {};

    if (!formulario.name.trim()) {
      nuevosErrores.name = "El nombre es obligatorio.";
    }

    if (!formulario.email.trim()) {
      nuevosErrores.email = "El correo es obligatorio.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formulario.email)
    ) {
      nuevosErrores.email = "Ingresa un correo válido.";
    }

    if (!formulario.phone.trim()) {
      nuevosErrores.phone = "El teléfono es obligatorio.";
    }

    if (!formulario.city.trim()) {
      nuevosErrores.city = "La ciudad es obligatoria.";
    }

    setErrores(nuevosErrores);

    return Object.keys(nuevosErrores).length === 0;
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();

    if (!validarFormulario()) {
      return;
    }

    try {
      setGuardando(true);

      const datosUsuario = {
        name: formulario.name.trim(),
        email: formulario.email.trim(),
        phone: formulario.phone.trim(),
        city: formulario.city.trim(),
        address: {
          city: formulario.city.trim()
        }
      };

      if (usuarioEditar) {
        await onActualizar(
          usuarioEditar.id,
          datosUsuario
        );
      } else {
        await onCrear(datosUsuario);
      }

      setFormulario(estadoInicial);
      setErrores({});
    } finally {
      setGuardando(false);
    }
  }

  function cancelarEdicion() {
    setFormulario(estadoInicial);
    setErrores({});

    if (onCancelar) {
      onCancelar();
    }
  }

  return (
    <section className="form-panel">
      <div className="form-header">
        <div>
          <p className="eyebrow-form">
            {usuarioEditar
              ? "Modificar registro"
              : "Nuevo registro"}
          </p>

          <h2>
            {usuarioEditar
              ? "Editar usuario"
              : "Agregar usuario"}
          </h2>
        </div>

        {usuarioEditar && (
          <span className="editing-badge">
            Editando
          </span>
        )}
      </div>

      <form onSubmit={manejarEnvio} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="name">
              Nombre completo
            </label>

            <input
              id="name"
              name="name"
              type="text"
              value={formulario.name}
              onChange={manejarCambio}
              placeholder="Ej.: Ana González"
              className={errores.name ? "input-error" : ""}
            />

            {errores.name && (
              <small className="error-text">
                {errores.name}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Correo electrónico
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={formulario.email}
              onChange={manejarCambio}
              placeholder="ana@email.com"
              className={errores.email ? "input-error" : ""}
            />

            {errores.email && (
              <small className="error-text">
                {errores.email}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phone">
              Teléfono
            </label>

            <input
              id="phone"
              name="phone"
              type="tel"
              value={formulario.phone}
              onChange={manejarCambio}
              placeholder="+595 981 234 567"
              className={errores.phone ? "input-error" : ""}
            />

            {errores.phone && (
              <small className="error-text">
                {errores.phone}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="city">
              Ciudad
            </label>

            <input
              id="city"
              name="city"
              type="text"
              value={formulario.city}
              onChange={manejarCambio}
              placeholder="Ej.: Asunción"
              className={errores.city ? "input-error" : ""}
            />

            {errores.city && (
              <small className="error-text">
                {errores.city}
              </small>
            )}
          </div>
        </div>

        <div className="form-actions">
          <button
            type="submit"
            className="btn-primary"
            disabled={guardando}
          >
            {guardando
              ? "Guardando..."
              : usuarioEditar
                ? "Guardar cambios"
                : "Agregar usuario"}
          </button>

          {usuarioEditar && (
            <button
              type="button"
              className="btn-cancelar"
              onClick={cancelarEdicion}
              disabled={guardando}
            >
              Cancelar edición
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default UserForm;