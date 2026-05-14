(function () {
  const form = document.getElementById("registro");
  const statusEl = document.getElementById("status");
  const submitBtn = form.querySelector('button[type="submit"]');

  function setStatus(message, type) {
    statusEl.textContent = message;
    statusEl.className = type || "";
  }

  function getSubmitUrl() {
    if (
      typeof FORM_SUBMIT_URL !== "undefined" &&
      FORM_SUBMIT_URL &&
      !FORM_SUBMIT_URL.includes("PEGA_AQUI")
    ) {
      return FORM_SUBMIT_URL;
    }
    if (
      typeof GOOGLE_SCRIPT_URL !== "undefined" &&
      GOOGLE_SCRIPT_URL &&
      !GOOGLE_SCRIPT_URL.includes("PEGA_AQUI")
    ) {
      return GOOGLE_SCRIPT_URL;
    }
    return null;
  }

  function submitViaHiddenIframe(payload) {
    var submitUrl = getSubmitUrl();
    if (!submitUrl) {
      setStatus(
        "Configura FORM_SUBMIT_URL en config.js con la URL /exec de Apps Script.",
        "error"
      );
      submitBtn.disabled = false;
      return;
    }

    const iframeName = "form_post_sink";
    let iframe = document.querySelector('iframe[name="' + iframeName + '"]');
    if (!iframe) {
      iframe = document.createElement("iframe");
      iframe.name = iframeName;
      iframe.title = "Destino de envío";
      iframe.setAttribute("aria-hidden", "true");
      document.body.appendChild(iframe);
    }

    const tempForm = document.createElement("form");
    tempForm.method = "POST";
    tempForm.action = submitUrl;
    tempForm.target = iframeName;
    tempForm.acceptCharset = "UTF-8";
    tempForm.style.display = "none";

    Object.keys(payload).forEach(function (key) {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = payload[key];
      tempForm.appendChild(input);
    });

    document.body.appendChild(tempForm);
    tempForm.submit();
    document.body.removeChild(tempForm);

    setStatus("¡Solicitud enviada! Revisa tu hoja de cálculo.", "success");
    form.reset();
    submitBtn.disabled = false;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    setStatus("", "");

    const cliente = form.cliente.value.trim();
    const compania = form.compania.value.trim();
    const usuario = form.usuario.value.trim();
    const email = form.email.value.trim();
    const roles = form.roles.value;
    const perfilDatosSensibles = form.perfil_datos_sensibles.value;
    const areaInterna = form.area_interna.value.trim();
    const descripcion = form.descripcion.value.trim();

    if (
      !cliente ||
      !compania ||
      !usuario ||
      !email ||
      !roles ||
      !perfilDatosSensibles ||
      !areaInterna ||
      !descripcion
    ) {
      setStatus("Completa todos los campos obligatorios.", "error");
      return;
    }

    submitBtn.disabled = true;
    setStatus("Enviando…", "");

    submitViaHiddenIframe({
      cliente: cliente,
      compania: compania,
      usuario: usuario,
      email: email,
      roles: roles,
      perfil_datos_sensibles: perfilDatosSensibles,
      area_interna: areaInterna,
      descripcion: descripcion,
    });
  });
})();
