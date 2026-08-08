/* =========================================================================
   WORKAFOLIO — LANDING "IMPULSO COMERCIAL"
   main.js — Comportamiento e interactividad
   =========================================================================
   Índice de este archivo:
   1. Inicialización de AOS (animaciones on-scroll)
   2. Menú móvil (toggle hamburguesa)
   3. Header: sombra al hacer scroll
   4. Botón "volver arriba"
   5. Año dinámico en footer
   6. Validación formulario de registro (10a)
   7. Validación formulario de contacto general (10b)
   8. Utilidades de validación compartidas
   ========================================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* =======================================================================
     1. INICIALIZACIÓN DE AOS
     Librería ya usada en el sitio informativo; mismo patrón que Arsha.
     ======================================================================= */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 700,
      easing: 'ease-in-out',
      once: true,
      offset: 80
    });
  }


  /* =======================================================================
     2. MENÚ MÓVIL (toggle hamburguesa)
     ======================================================================= */
  const navToggle = document.querySelector('.wf-mobile-toggle');
  const navMenu = document.querySelector('.wf-nav-menu-movil');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      navMenu.classList.toggle('wf-nav-abierto');
      const iconoAbierto = navToggle.querySelector('.bi-list');
      const iconoCerrado = navToggle.querySelector('.bi-x');
      if (iconoAbierto && iconoCerrado) {
        iconoAbierto.classList.toggle('d-none');
        iconoCerrado.classList.toggle('d-none');
      }
    });

    // Cierra el menú automáticamente al elegir un enlace (mismo patrón usado en el sitio principal)
    document.querySelectorAll('.wf-nav-menu a').forEach(function (enlace) {
      enlace.addEventListener('click', function () {
        navMenu.classList.remove('wf-nav-abierto');
      });
    });
  }


  /* =======================================================================
     3. HEADER: sombra reforzada al hacer scroll
     ======================================================================= */
  const header = document.querySelector('.wf-header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 30) {
        header.classList.add('wf-header-scroll');
      } else {
        header.classList.remove('wf-header-scroll');
      }
    });
  }


  /* =======================================================================
     4. BOTÓN "VOLVER ARRIBA"
     ======================================================================= */
  const btnVolverArriba = document.querySelector('.wf-volver-arriba');
  if (btnVolverArriba) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        btnVolverArriba.classList.add('wf-visible');
      } else {
        btnVolverArriba.classList.remove('wf-visible');
      }
    });

    btnVolverArriba.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }


  /* =======================================================================
     5. AÑO DINÁMICO EN FOOTER
     ======================================================================= */
  const footerAnio = document.querySelector('.wf-footer-anio');
  if (footerAnio) {
    footerAnio.textContent = new Date().getFullYear();
  }


  /* =======================================================================
     6. VALIDACIÓN — FORMULARIO DE REGISTRO (Sección 10a)
     Campos requeridos: nombre, negocio, giro, ciudad, teléfono
     Campos opcionales: correo, cómo te enteraste
     ======================================================================= */
  const formRegistro = document.querySelector('#wf-form-registro');

  if (formRegistro) {
    formRegistro.addEventListener('submit', function (e) {
      e.preventDefault();

      let formularioValido = true;

      // Nombre completo
      formularioValido = validarCampoTexto('#wf-reg-nombre', 2) && formularioValido;

      // Nombre del negocio
      formularioValido = validarCampoTexto('#wf-reg-negocio', 2) && formularioValido;

      // Giro / Sector (select)
      formularioValido = validarSelect('#wf-reg-giro') && formularioValido;

      // Ciudad (select)
      formularioValido = validarSelect('#wf-reg-ciudad') && formularioValido;

      // Teléfono / WhatsApp
      formularioValido = validarTelefono('#wf-reg-telefono') && formularioValido;

      // Correo (opcional, pero si se llenó debe ser válido)
      formularioValido = validarCorreoOpcional('#wf-reg-correo') && formularioValido;

      if (formularioValido) {
        mostrarConfirmacion(
          formRegistro,
          '#wf-reg-confirmacion',
          '#wf-reg-nombre',
          '#wf-reg-ciudad'
        );
        // NOTA PARA EL INGENIERO:
        // Aquí se conecta el envío real de datos (fetch/AJAX/endpoint propio).
        // El formulario ya cuenta con atributos "name" en cada campo,
        // listos para integrarse sin modificar esta validación.
        // formRegistro.reset(); // Descomentar si se desea limpiar el formulario tras conectar el backend real.
      }
    });
  }


  /* =======================================================================
     7. VALIDACIÓN — FORMULARIO DE CONTACTO GENERAL (Sección 10b)
     Campos requeridos: nombre, (teléfono O correo)
     Campos opcionales: mensaje, ciudad
     ======================================================================= */
  const formContacto = document.querySelector('#wf-form-contacto');

  if (formContacto) {
    formContacto.addEventListener('submit', function (e) {
      e.preventDefault();

      let formularioValido = true;

      // Nombre
      formularioValido = validarCampoTexto('#wf-con-nombre', 2) && formularioValido;

      // Teléfono o correo: al menos uno debe estar lleno y ser válido
      const campoContactoInput = document.querySelector('#wf-con-contacto');
      const valorContacto = campoContactoInput ? campoContactoInput.value.trim() : '';
      const grupoContacto = campoContactoInput ? campoContactoInput.closest('.wf-form-group') : null;
      const mensajeErrorContacto = grupoContacto ? grupoContacto.querySelector('.wf-mensaje-error') : null;

      const esCorreoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valorContacto);
      const esTelefonoValido = /^[0-9\s()+-]{10,}$/.test(valorContacto);

      if (valorContacto === '' || (!esCorreoValido && !esTelefonoValido)) {
        if (grupoContacto) grupoContacto.classList.add('wf-error');
        if (mensajeErrorContacto) {
          mensajeErrorContacto.textContent = valorContacto === ''
            ? 'Ingresa un teléfono o correo de contacto.'
            : 'Ingresa un teléfono o correo válido.';
        }
        formularioValido = false;
      } else {
        if (grupoContacto) grupoContacto.classList.remove('wf-error');
      }

      if (formularioValido) {
        mostrarConfirmacion(
          formContacto,
          '#wf-con-confirmacion',
          '#wf-con-nombre',
          null
        );
        // NOTA PARA EL INGENIERO:
        // Mismo criterio que el formulario de registro: conectar aquí el envío real.
        // formContacto.reset();
      }
    });
  }


  /* =======================================================================
     8. UTILIDADES DE VALIDACIÓN COMPARTIDAS
     ======================================================================= */

  // Valida un campo de texto simple (requerido, largo mínimo)
  function validarCampoTexto(selector, largoMinimo) {
    const campo = document.querySelector(selector);
    if (!campo) return true;

    const grupo = campo.closest('.wf-form-group');
    const mensajeError = grupo ? grupo.querySelector('.wf-mensaje-error') : null;
    const valor = campo.value.trim();

    if (valor.length < largoMinimo) {
      if (grupo) grupo.classList.add('wf-error');
      if (mensajeError) mensajeError.textContent = 'Este campo es obligatorio.';
      return false;
    }

    if (grupo) grupo.classList.remove('wf-error');
    return true;
  }

  // Valida que un <select> requerido tenga una opción distinta a la de placeholder
  function validarSelect(selector) {
    const campo = document.querySelector(selector);
    if (!campo) return true;

    const grupo = campo.closest('.wf-form-group');
    const mensajeError = grupo ? grupo.querySelector('.wf-mensaje-error') : null;

    if (campo.value === '' || campo.value === null) {
      if (grupo) grupo.classList.add('wf-error');
      if (mensajeError) mensajeError.textContent = 'Selecciona una opción.';
      return false;
    }

    if (grupo) grupo.classList.remove('wf-error');
    return true;
  }

  // Valida un teléfono requerido (mínimo 10 dígitos, admite espacios/guiones/paréntesis)
  function validarTelefono(selector) {
    const campo = document.querySelector(selector);
    if (!campo) return true;

    const grupo = campo.closest('.wf-form-group');
    const mensajeError = grupo ? grupo.querySelector('.wf-mensaje-error') : null;
    const valor = campo.value.trim();
    const esValido = /^[0-9\s()+-]{10,}$/.test(valor);

    if (!esValido) {
      if (grupo) grupo.classList.add('wf-error');
      if (mensajeError) {
        mensajeError.textContent = valor === ''
          ? 'Ingresa tu número de teléfono.'
          : 'Ingresa un teléfono válido (mínimo 10 dígitos).';
      }
      return false;
    }

    if (grupo) grupo.classList.remove('wf-error');
    return true;
  }

  // Valida un correo opcional: si está vacío, pasa; si tiene contenido, debe ser válido
  function validarCorreoOpcional(selector) {
    const campo = document.querySelector(selector);
    if (!campo) return true;

    const grupo = campo.closest('.wf-form-group');
    const mensajeError = grupo ? grupo.querySelector('.wf-mensaje-error') : null;
    const valor = campo.value.trim();

    if (valor === '') {
      if (grupo) grupo.classList.remove('wf-error');
      return true;
    }

    const esValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
    if (!esValido) {
      if (grupo) grupo.classList.add('wf-error');
      if (mensajeError) mensajeError.textContent = 'Ingresa un correo válido.';
      return false;
    }

    if (grupo) grupo.classList.remove('wf-error');
    return true;
  }

  // Muestra el mensaje de confirmación personalizado y oculta el formulario
  // nombreSelector y ciudadSelector se usan para personalizar el texto (ciudadSelector es opcional)
  function mostrarConfirmacion(formulario, confirmacionSelector, nombreSelector, ciudadSelector) {
    const contenedorConfirmacion = document.querySelector(confirmacionSelector);
    const campoNombre = document.querySelector(nombreSelector);
    const nombre = campoNombre ? campoNombre.value.trim().split(' ')[0] : '';

    if (contenedorConfirmacion) {
      let textoBase = contenedorConfirmacion.getAttribute('data-mensaje-base') || '';
      textoBase = textoBase.replace('{nombre}', nombre || 'ahí');

      if (ciudadSelector) {
        const campoCiudad = document.querySelector(ciudadSelector);
        const ciudad = campoCiudad ? campoCiudad.value : '';
        textoBase = textoBase.replace('{ciudad}', ciudad || 'tu ciudad');
      }

      contenedorConfirmacion.querySelector('.wf-mensaje-texto').textContent = textoBase;
      contenedorConfirmacion.classList.add('wf-visible');
      contenedorConfirmacion.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    formulario.style.display = 'none';
  }

});
