// Formulario HouseCam: el navegador solo conoce la URL pública del Worker.
(() => {
  const API_ENDPOINT = "https://housecam-requests.lalita635-dev.workers.dev/";
  const form = document.getElementById("request-form");
  if (!form) return;
  const status = document.getElementById("form-status");
  const button = form.querySelector('button[type="submit"]');
  const startedAt = document.getElementById("form-started-at");
  const initialLabel = button.innerHTML;
  const markStart = () => { startedAt.value = String(Date.now()); };
  markStart();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.className = "form-status";
    status.textContent = "";
    if (API_ENDPOINT.includes("REEMPLAZAR-POR-TU-WORKER")) {
      status.classList.add("error");
      status.textContent = "El formulario todavía no está conectado. Intentá nuevamente más adelante.";
      return;
    }
    const payload = Object.fromEntries(new FormData(form).entries());
    button.disabled = true;
    button.textContent = "Enviando…";
    try {
      const response = await fetch(API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.ok) throw new Error(result.error || "No se pudo enviar la solicitud.");
      form.reset();
      markStart();
      status.classList.add("success");
      status.textContent = "¡Solicitud enviada! Gracias por escribir. Me pondré en contacto con vos.";
    } catch (error) {
      status.classList.add("error");
      status.textContent = error.message || "Ocurrió un error. Probá nuevamente en unos minutos.";
    } finally {
      button.disabled = false;
      button.innerHTML = initialLabel;
    }
  });
})();
