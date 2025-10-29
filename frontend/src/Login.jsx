import { useState } from 'react';

function Login() {
  const [logueado, setLogueado] = useState(false);

  return (
    <div>
      {logueado ? (
        <>
          <h2>Bienvenido de nuevo 👋</h2>
          <button onClick={() => setLogueado(false)}>Cerrar sesión</button>
        </>
      ) : (
        <>
          <h2>Por favor inicia sesión</h2>
          <button onClick={() => setLogueado(true)}>Iniciar sesión</button>
        </>
      )}
    </div>
  );
}

export default Login;
