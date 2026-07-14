function Alert({ tipo = "info", mensaje, onClose }) {
    if (!mensaje) {
        return null;
    }

    return (
        <div className={`alert alert-${tipo}`}>
            <span>{mensaje}</span>

            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar alerta"
                >
                    ×
                </button>
            )}
        </div>
    );
}

export default Alert;