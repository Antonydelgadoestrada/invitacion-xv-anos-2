(function () {
  "use strict";

  const cfg = window.INVITACION_CONFIG;
  if (!cfg) return;

  // 1. Título de la página
  document.title = cfg.tituloPagina || "Mis Quince Años";

  // 1.5 MODAL INICIAL: SOLO ADULTOS (aparece al abrir la invitación)
  const adultosModal = document.getElementById("adultos-modal");
  const amBgImg = document.getElementById("am-bg-img");
  const amBadge = document.getElementById("am-badge");
  const amTitulo = document.getElementById("am-titulo");
  const amSubtitulo = document.getElementById("am-subtitulo");
  const amMensaje = document.getElementById("am-mensaje");
  const amBtnLabel = document.getElementById("am-btn-label");
  const amContinueBtn = document.getElementById("am-continue-btn");

  const avisoCfg = cfg.avisoAdultos || { activo: true };
  const entryModalEnabled = Boolean(adultosModal && avisoCfg.activo !== false);

  if (adultosModal) {
    if (entryModalEnabled) {
      if (amBgImg && avisoCfg.imagenFondo) amBgImg.src = avisoCfg.imagenFondo;
      if (amBadge && avisoCfg.etiqueta) amBadge.textContent = avisoCfg.etiqueta;
      if (amTitulo && avisoCfg.titulo) amTitulo.textContent = avisoCfg.titulo;
      if (amSubtitulo && avisoCfg.subtitulo) amSubtitulo.textContent = avisoCfg.subtitulo;
      if (amMensaje && avisoCfg.mensaje) amMensaje.textContent = avisoCfg.mensaje;
      if (amBtnLabel && avisoCfg.textoBoton) amBtnLabel.textContent = avisoCfg.textoBoton;

      // El aviso aparece casi al final: cuando el invitado llega a la sección de confirmar asistencia
      let entryShown = false;
      let isClosingEntry = false;

      const openEntryModal = () => {
        if (entryShown) return;
        entryShown = true;
        adultosModal.hidden = false;
        document.body.classList.add("has-adultos-modal");
      };

      const closeEntryModal = () => {
        if (isClosingEntry) return;
        isClosingEntry = true;
        adultosModal.classList.add("is-closing");
        setTimeout(() => {
          document.body.classList.remove("has-adultos-modal");
        }, 120);
        setTimeout(() => {
          adultosModal.hidden = true;
          adultosModal.classList.remove("is-closing");
        }, 440);
      };

      if (amContinueBtn) {
        amContinueBtn.addEventListener("click", closeEntryModal);
      }

      const triggerSection =
        document.getElementById("sec-confirmar") ||
        document.getElementById("sec-regalo");

      if (triggerSection && "IntersectionObserver" in window) {
        const entryObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                openEntryModal();
                entryObserver.disconnect();
              }
            });
          },
          { threshold: 0.35 }
        );
        entryObserver.observe(triggerSection);
      } else if (triggerSection) {
        const onScrollCheck = () => {
          const r = triggerSection.getBoundingClientRect();
          if (r.top < window.innerHeight * 0.65) {
            openEntryModal();
            window.removeEventListener("scroll", onScrollCheck);
          }
        };
        window.addEventListener("scroll", onScrollCheck, { passive: true });
      }
    } else {
      adultosModal.hidden = true;
      document.body.classList.remove("has-adultos-modal");
    }
  }

  // 2. SECCIÓN 0: Portada + Reproductor de audio automático (00:00 - 01:26)
  const portadaBg = document.getElementById("portada-bg-img");
  const portadaNombre = document.getElementById("portada-nombre");
  const portadaSubtitulo = document.getElementById("portada-subtitulo");

  if (portadaBg) portadaBg.src = cfg.portada.imagenFondo;

  if (portadaNombre) {
    portadaNombre.innerHTML = "";
    cfg.portada.nombreLineas.forEach((linea) => {
      const span = document.createElement("span");
      span.textContent = linea;
      portadaNombre.appendChild(span);
    });
  }

  if (portadaSubtitulo) {
    portadaSubtitulo.textContent = cfg.portada.subtitulo;
  }

  // Control del reproductor de audio nativo (reproduce de 00:00 a 01:26 en bucle suave)
  const bgAudio = document.getElementById("bg-audio");
  const playerBox = document.getElementById("portada-player");
  const ppTrack = document.getElementById("pp-track");
  const ppFill = document.getElementById("pp-track-fill");
  const ppThumb = document.getElementById("pp-track-thumb");
  const ppPlayBtn = document.getElementById("pp-play-btn");
  const ppPrevBtn = document.getElementById("pp-prev-btn");
  const ppNextBtn = document.getElementById("pp-next-btn");
  const ppHeartBtn = document.getElementById("pp-heart-btn");
  const ppMuteBtn = document.getElementById("pp-mute-btn");
  const musicFab = document.getElementById("music-fab");

  if (bgAudio) {
    const startSec = Number(cfg.portada.audioInicioSeg || 0);
    const endSec = Number(cfg.portada.audioFinSeg || 86);
    const fadeWindow = 1.8; // desvanecimiento suave antes de 01:26
    let userPaused = false;

    if (cfg.portada.audioSrc) {
      bgAudio.src = cfg.portada.audioSrc;
    }

    function syncPlayerUI() {
      const playing = !bgAudio.paused && !bgAudio.ended;
      if (playerBox) {
        playerBox.classList.toggle("is-playing", playing);
        playerBox.classList.toggle("is-muted", bgAudio.muted);
      }
      if (musicFab) {
        musicFab.classList.toggle("is-playing", playing);
      }
    }

    function updateProgress() {
      const t = Math.max(startSec, Math.min(endSec, bgAudio.currentTime || 0));
      const pct = ((t - startSec) / Math.max(1, endSec - startSec)) * 100;
      if (ppFill) ppFill.style.width = `${pct}%`;
      if (ppThumb) ppThumb.style.left = `${pct}%`;
      if (ppTrack) ppTrack.setAttribute("aria-valuenow", String(Math.round(t)));
    }

    function restartSegment(shouldPlay) {
      bgAudio.currentTime = startSec;
      bgAudio.volume = 1;
      updateProgress();
      if (shouldPlay) {
        bgAudio.play().then(syncPlayerUI).catch(() => {});
      }
    }

    bgAudio.addEventListener("timeupdate", () => {
      const cur = bgAudio.currentTime;
      if (cur >= endSec - 0.08) {
        // Corta antes de que aparezcan voces después de 1:26 y vuelve suavemente al inicio
        restartSegment(!bgAudio.paused);
        return;
      }
      if (cur >= endSec - fadeWindow && !bgAudio.muted) {
        const remaining = Math.max(0, endSec - cur);
        bgAudio.volume = Math.max(0, Math.min(1, remaining / fadeWindow));
      } else if (bgAudio.volume !== 1) {
        bgAudio.volume = 1;
      }
      updateProgress();
    });

    bgAudio.addEventListener("ended", () => {
      if (!userPaused) {
        restartSegment(true);
      } else {
        syncPlayerUI();
      }
    });

    bgAudio.addEventListener("play", syncPlayerUI);
    bgAudio.addEventListener("pause", syncPlayerUI);

    function togglePlay() {
      if (bgAudio.paused) {
        userPaused = false;
        if (bgAudio.currentTime >= endSec - 0.2) {
          bgAudio.currentTime = startSec;
        }
        bgAudio.volume = 1;
        bgAudio.play().then(syncPlayerUI).catch(() => {});
      } else {
        userPaused = true;
        bgAudio.pause();
        syncPlayerUI();
      }
    }

    if (ppPlayBtn) ppPlayBtn.addEventListener("click", togglePlay);
    if (musicFab) musicFab.addEventListener("click", togglePlay);
    if (ppPrevBtn) ppPrevBtn.addEventListener("click", () => {
      userPaused = false;
      restartSegment(true);
    });
    if (ppNextBtn) ppNextBtn.addEventListener("click", () => {
      userPaused = false;
      restartSegment(true);
    });
    if (ppHeartBtn) {
      ppHeartBtn.addEventListener("click", () => {
        ppHeartBtn.classList.toggle("is-liked");
      });
    }
    if (ppMuteBtn) {
      ppMuteBtn.addEventListener("click", () => {
        bgAudio.muted = !bgAudio.muted;
        syncPlayerUI();
      });
    }
    if (ppTrack) {
      ppTrack.addEventListener("click", (e) => {
        const rect = ppTrack.getBoundingClientRect();
        const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        bgAudio.currentTime = startSec + ratio * (endSec - startSec);
        bgAudio.volume = 1;
        updateProgress();
        if (bgAudio.paused) {
          userPaused = false;
          bgAudio.play().then(syncPlayerUI).catch(() => {});
        }
      });
    }

    // Intento inmediato de reproducción automática al abrir la tarjeta + desbloqueo en el primer toque
    function unlockOnFirstInteraction() {
      if (!userPaused && bgAudio.paused) {
        bgAudio.volume = 1;
        bgAudio.play().then(syncPlayerUI).catch(() => {});
      }
      ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
        window.removeEventListener(evt, unlockOnFirstInteraction, true);
      });
    }

    function attemptAutoplay() {
      bgAudio.currentTime = startSec;
      bgAudio.volume = 1;
      const playPromise = bgAudio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            syncPlayerUI();
          })
          .catch(() => {
            // Si el navegador bloquea autoplay sin gesto previo, inicia al primer toque en cualquier parte
            syncPlayerUI();
            ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
              window.addEventListener(evt, unlockOnFirstInteraction, { capture: true, passive: true });
            });
          });
      }
    }

    if (document.readyState === "complete") {
      attemptAutoplay();
    } else {
      window.addEventListener("load", attemptAutoplay, { once: true });
      attemptAutoplay();
    }
  }

  // 3. SECCIÓN 1: Mensaje de bienvenida
  const bienvenidaBg = document.getElementById("bienvenida-bg-img");
  const bienvenidaPapel = document.getElementById("bienvenida-papel-img");
  const bienvenidaTexto = document.getElementById("bienvenida-texto");

  if (bienvenidaBg) bienvenidaBg.src = cfg.bienvenida.imagenFondo;
  if (bienvenidaPapel) bienvenidaPapel.src = cfg.bienvenida.imagenPapel;
  if (bienvenidaTexto) {
    bienvenidaTexto.innerHTML = "";
    cfg.bienvenida.lineas.forEach((linea) => {
      const p = document.createElement("p");
      p.textContent = linea;
      bienvenidaTexto.appendChild(p);
    });
  }

  // 4. SECCIÓN 2: Padres y Padrinos
  const familiaBg = document.getElementById("familia-bg-img");
  const familiaTexto = document.getElementById("familia-texto");

  if (familiaBg) familiaBg.src = cfg.familia.imagenFondo;
  if (familiaTexto) {
    familiaTexto.innerHTML = "";

    const addLine = (parent, text) => {
      const p = document.createElement("p");
      p.textContent = text;
      parent.appendChild(p);
    };

    addLine(familiaTexto, cfg.familia.introPadres);

    const boxPadres = document.createElement("div");
    boxPadres.className = "familia-highlight-box";
    cfg.familia.padres.forEach((nombre) => addLine(boxPadres, nombre));
    familiaTexto.appendChild(boxPadres);

    if (
      cfg.familia.introPadrinos &&
      Array.isArray(cfg.familia.padrinos) &&
      cfg.familia.padrinos.length > 0
    ) {
      addLine(familiaTexto, cfg.familia.introPadrinos);

      const boxPadrinos = document.createElement("div");
      boxPadrinos.className = "familia-highlight-box familia-highlight-box--padrinos";
      cfg.familia.padrinos.forEach((nombre) => addLine(boxPadrinos, nombre));
      familiaTexto.appendChild(boxPadrinos);
    }

    cfg.familia.cierre.forEach((linea) => addLine(familiaTexto, linea));
  }

  // 5. SECCIÓN 3: Cuenta Regresiva
  const cdBg = document.getElementById("countdown-bg-img");
  const cdTit1 = document.getElementById("countdown-titulo-1");
  const cdTit2 = document.getElementById("countdown-titulo-2");
  const cdFecha = document.getElementById("countdown-fecha");

  if (cdBg) cdBg.src = cfg.cuentaRegresiva.imagenFondo;
  if (cdTit1) cdTit1.textContent = cfg.cuentaRegresiva.tituloLinea1;
  if (cdTit2) cdTit2.textContent = cfg.cuentaRegresiva.tituloLinea2;
  if (cdFecha) {
    cdFecha.innerHTML = `<span>${escapeHtml(
      cfg.cuentaRegresiva.etiquetaFecha
    )}</span><span>${escapeHtml(cfg.cuentaRegresiva.textoFecha)}</span>`;
  }

  // Lógica del contador regresivo en vivo
  const elDias = document.getElementById("cd-dias");
  const elHoras = document.getElementById("cd-horas");
  const elMinutos = document.getElementById("cd-minutos");
  const elSegundos = document.getElementById("cd-segundos");

  const targetTime = new Date(cfg.cuentaRegresiva.fechaObjetivoISO).getTime();

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function updateCountdown() {
    const now = Date.now();
    let diff = Math.max(0, targetTime - now);

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= dias * 1000 * 60 * 60 * 24;
    const horas = Math.floor(diff / (1000 * 60 * 60));
    diff -= horas * 1000 * 60 * 60;
    const minutos = Math.floor(diff / (1000 * 60));
    diff -= minutos * 1000 * 60;
    const segundos = Math.floor(diff / 1000);

    if (elDias) elDias.textContent = pad2(dias);
    if (elHoras) elHoras.textContent = pad2(horas);
    if (elMinutos) elMinutos.textContent = pad2(minutos);
    if (elSegundos) elSegundos.textContent = pad2(segundos);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 6. SECCIÓN 4: Itinerario
  const itBgTop = document.getElementById("itinerario-bg-top-img");
  const itBgBottom = document.getElementById("itinerario-bg-bottom-img");
  const itTitulo = document.getElementById("itinerario-titulo");
  const itLista = document.getElementById("itinerario-lista");

  if (itBgTop) itBgTop.src = cfg.itinerario.imagenFondo;
  if (itBgBottom) itBgBottom.src = cfg.itinerario.imagenFondo;
  if (itTitulo) itTitulo.textContent = cfg.itinerario.titulo;

  if (itLista) {
    itLista.innerHTML = "";
    cfg.itinerario.eventos.forEach((ev, idx) => {
      const horaEl = document.createElement("div");
      horaEl.className = ev.destacado
        ? "itinerario-hora itinerario-hora--destacado"
        : "itinerario-hora";
      horaEl.style.top = `calc(${ev.topHora} * var(--u))`;
      horaEl.setAttribute("data-reveal", "");
      horaEl.setAttribute("data-reveal-delay", String((idx % 3) * 60));
      horaEl.textContent = ev.hora;
      itLista.appendChild(horaEl);

      ev.descripciones.forEach((desc) => {
        const descEl = document.createElement("div");
        descEl.className = ev.destacado
          ? "itinerario-desc itinerario-desc--destacado"
          : "itinerario-desc";
        descEl.style.top = `calc(${desc.top} * var(--u))`;
        descEl.setAttribute("data-reveal", "");
        descEl.setAttribute("data-reveal-delay", String((idx % 3) * 60 + 60));
        descEl.textContent = desc.texto;
        itLista.appendChild(descEl);
      });
    });

    // Bloque destacado de empresas (JK Producciones + DJ Matt) dentro del itinerario
    const ed = cfg.itinerario.empresasDestacadas;
    if (ed && Array.isArray(ed.items) && ed.items.length > 0) {
      const card = document.createElement("div");
      card.className = "itinerario-brands";
      card.setAttribute("data-reveal", "");

      const eyebrow = document.createElement("p");
      eyebrow.className = "it-brands-eyebrow";
      eyebrow.textContent = ed.eyebrow || "Con la presencia especial de";
      card.appendChild(eyebrow);

      const row = document.createElement("div");
      row.className = "it-brands-row";

      ed.items.forEach((item) => {
        const col = document.createElement("div");
        col.className = "it-brand-item";

        const logoWrap = document.createElement("div");
        logoWrap.className = "it-brand-logo-wrap";

        const img = document.createElement("img");
        img.src = item.logo;
        img.alt = item.nombre;
        img.className = `it-brand-logo ${item.clase || ""}`.trim();

        const name = document.createElement("span");
        name.className = "it-brand-name";
        name.textContent = item.nombre;

        logoWrap.appendChild(img);
        col.appendChild(logoWrap);
        col.appendChild(name);
        if (item.rol) {
          const role = document.createElement("span");
          role.className = "it-brand-role";
          role.textContent = item.rol;
          col.appendChild(role);
        }
        row.appendChild(col);
      });

      card.appendChild(row);
      itLista.appendChild(card);
    }
  }

  // 7. SECCIÓN 5: Ubicación
  const ubLink = document.getElementById("ubicacion-link");
  const ubBg = document.getElementById("ubicacion-bg-img");
  const ubHand = document.getElementById("ubicacion-hand-img");
  const ubHint = document.getElementById("ubicacion-hint-text");

  if (ubLink) ubLink.href = cfg.ubicacion.enlaceMapa;
  if (ubBg) {
    ubBg.src = cfg.ubicacion.imagenFondo;
    ubBg.alt = cfg.ubicacion.alt;
  }
  if (ubHand) ubHand.src = cfg.ubicacion.imagenIconoClic;
  if (ubHint && cfg.ubicacion.avisoMapa) {
    ubHint.textContent = cfg.ubicacion.avisoMapa;
  }

  // 8. SECCIÓN 6: Dress Code (Sport Elegante + Colores Reservados + Posdata)
  const dcTit = document.getElementById("dc-titulo");
  const dcEst = document.getElementById("dc-estilo");
  const dcMuj = document.getElementById("dc-mujeres");
  const dcVar = document.getElementById("dc-varones");
  const dcResTit = document.getElementById("dc-reservados-titulo");
  const dcSwatches = document.getElementById("dc-swatches");
  const dcPdLbl = document.getElementById("dc-posdata-label");
  const dcPdTxt = document.getElementById("dc-posdata-texto");
  const dcBg = document.getElementById("dresscode-bg-img");

  if (dcTit) dcTit.textContent = cfg.dressCode.titulo;
  if (dcEst) dcEst.textContent = cfg.dressCode.estilo;
  if (dcMuj) dcMuj.textContent = cfg.dressCode.mujeres;
  if (dcVar) dcVar.textContent = cfg.dressCode.varones;
  if (dcResTit && cfg.dressCode.coloresReservadosTitulo) {
    dcResTit.textContent = cfg.dressCode.coloresReservadosTitulo;
  }
  if (dcSwatches && Array.isArray(cfg.dressCode.coloresReservados)) {
    dcSwatches.innerHTML = "";
    cfg.dressCode.coloresReservados.forEach((col) => {
      const item = document.createElement("div");
      item.className = "dc-swatch-item";

      const circle = document.createElement("span");
      circle.className = "dc-swatch-circle";
      circle.style.backgroundColor = col.hex;
      if (col.textura) {
        circle.style.backgroundImage = `url("${col.textura}")`;
      }
      circle.setAttribute("title", `${col.nombre} (Reservado)`);

      const label = document.createElement("span");
      label.className = "dc-swatch-name";
      label.textContent = col.nombre;

      item.appendChild(circle);
      item.appendChild(label);
      dcSwatches.appendChild(item);
    });
  }
  if (dcPdLbl) dcPdLbl.textContent = cfg.dressCode.posdataEtiqueta;
  if (dcPdTxt) dcPdTxt.textContent = cfg.dressCode.posdataTexto;
  if (dcBg) {
    dcBg.src = cfg.dressCode.imagenIlustracion;
    dcBg.alt = cfg.dressCode.alt;
  }

  // 9. SECCIÓN 7: Confirmar Asistencia (Formulario -> WhatsApp)
  const confBg = document.getElementById("confirmar-bg-img");
  const confPlaque = document.getElementById("confirmar-plaque-area");
  const confForm = document.getElementById("confirmar-form");
  const inputNombre = document.getElementById("rsvp-nombre");
  const inputDni = document.getElementById("rsvp-dni");
  const rsvpFeedback = document.getElementById("rsvp-feedback");

  if (confBg) {
    confBg.src = cfg.confirmacion.imagenFondo;
    confBg.alt = cfg.confirmacion.alt;
  }

  if (confPlaque && inputNombre) {
    confPlaque.addEventListener("click", () => {
      inputNombre.focus();
    });
  }

  if (inputDni) {
    inputDni.addEventListener("input", () => {
      inputDni.value = inputDni.value.replace(/\D/g, "").slice(0, 8);
    });
  }

  if (confForm && inputNombre && inputDni) {
    confForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = inputNombre.value.trim();
      const dni = inputDni.value.trim();

      if (rsvpFeedback) {
        rsvpFeedback.classList.remove("is-success");
        rsvpFeedback.textContent = "";
      }

      if (nombre.length < 2) {
        if (rsvpFeedback) {
          rsvpFeedback.textContent = "Por favor, ingresa tu nombre y apellidos.";
        }
        inputNombre.focus();
        return;
      }

      if (!/^\d{8}$/.test(dni)) {
        if (rsvpFeedback) {
          rsvpFeedback.textContent = "Por favor, ingresa un DNI válido de 8 dígitos.";
        }
        inputDni.focus();
        return;
      }

      const numero = String(cfg.confirmacion.numeroWhatsApp || "51962935852").replace(/\D/g, "");
      const plantilla =
        cfg.confirmacion.mensajePlantilla ||
        "¡Hola! Confirmo mi asistencia a los XV Años de Hellen Lucero ✨\n\nNombre: {nombre}\nDNI: {dni}";
      const mensaje = plantilla
        .replace("{nombre}", nombre)
        .replace("{dni}", dni);

      const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;

      if (rsvpFeedback) {
        rsvpFeedback.classList.add("is-success");
        rsvpFeedback.textContent = "¡Listo! Abriendo WhatsApp para enviar tu confirmación...";
      }

      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // 10. SECCIÓN 8: Regalo (Modal elegante con Yape QR y BBVA) + Despedida
  const regTrigger = document.getElementById("regalo-trigger");
  const regBg = document.getElementById("regalo-bg-img");
  const regHand = document.getElementById("regalo-hand-img");
  const regPapel = document.getElementById("regalo-papel-img");
  const regTexto = document.getElementById("regalo-texto");
  const despTit = document.getElementById("despedida-titulo");
  const despSub = document.getElementById("despedida-subtitulo");

  if (regBg) regBg.src = cfg.regalo.imagenFondo;
  if (regHand) regHand.src = cfg.regalo.imagenIconoClic;
  if (regPapel) regPapel.src = cfg.regalo.imagenPapel;
  if (regTexto) regTexto.textContent = cfg.regalo.textoBoton;
  if (despTit) despTit.textContent = cfg.regalo.despedidaTitulo;
  if (despSub) despSub.textContent = cfg.regalo.despedidaSubtitulo;

  // Poblar y controlar el modal de regalo
  const regModal = document.getElementById("regalo-modal");
  const rmCloseBtn = document.getElementById("rm-close-btn");
  const rmBgImg = document.getElementById("rm-bg-img");
  const rmTitulo = document.getElementById("rm-titulo");
  const rmSubtitulo = document.getElementById("rm-subtitulo");
  const rmQrImg = document.getElementById("rm-qr-img");
  const rmBancoTit = document.getElementById("rm-banco-titulo");
  const rmCuenta = document.getElementById("rm-cuenta");
  const rmCci = document.getElementById("rm-cci");

  if (cfg.regalo.modal) {
    if (rmBgImg) rmBgImg.src = cfg.regalo.modal.imagenFondo;
    if (rmTitulo) rmTitulo.textContent = cfg.regalo.modal.titulo;
    if (rmSubtitulo) rmSubtitulo.textContent = cfg.regalo.modal.subtitulo;
    if (rmQrImg) rmQrImg.src = cfg.regalo.modal.imagenQrYape;
    if (rmBancoTit) rmBancoTit.textContent = cfg.regalo.modal.bancoTitulo;
    if (rmCuenta) rmCuenta.textContent = cfg.regalo.modal.numeroCuenta;
    if (rmCci) rmCci.textContent = cfg.regalo.modal.cci;
  }

  function openRegaloModal() {
    if (!regModal) return;
    regModal.hidden = false;
    requestAnimationFrame(() => regModal.classList.add("is-open"));
    document.body.style.overflow = "hidden";
  }

  function closeRegaloModal() {
    if (!regModal) return;
    regModal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!regModal.classList.contains("is-open")) {
        regModal.hidden = true;
      }
    }, 240);
  }

  if (regTrigger) {
    regTrigger.addEventListener("click", openRegaloModal);
  }
  if (window.location.hash === "#regalo") {
    openRegaloModal();
  }
  if (rmCloseBtn) {
    rmCloseBtn.addEventListener("click", closeRegaloModal);
  }
  if (regModal) {
    regModal.addEventListener("click", (e) => {
      if (e.target === regModal) closeRegaloModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && regModal && !regModal.hidden) {
      closeRegaloModal();
    }
  });

  // Botones de copiar número de cuenta / CCI
  document.querySelectorAll(".rm-copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-copy-target");
      const targetEl = targetId ? document.getElementById(targetId) : null;
      const text = targetEl ? targetEl.textContent.trim() : "";
      if (!text) return;

      const showCopied = () => {
        btn.textContent = "¡Copiado! ✓";
        btn.classList.add("is-copied");
        setTimeout(() => {
          btn.textContent = "Copiar";
          btn.classList.remove("is-copied");
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied).catch(() => {
          fallbackCopy(text);
          showCopied();
        });
      } else {
        fallbackCopy(text);
        showCopied();
      }
    });
  });

  function fallbackCopy(val) {
    const ta = document.createElement("textarea");
    ta.value = val;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
  }

  // 11. SECCIÓN 9: Colaboradores simbólicos (Producción & Música)
  const colabTitulo = document.getElementById("colab-titulo");
  const colabGrid = document.getElementById("colab-grid");

  if (cfg.colaboradores) {
    if (colabTitulo && cfg.colaboradores.titulo) {
      colabTitulo.textContent = cfg.colaboradores.titulo;
    }
    if (colabGrid && Array.isArray(cfg.colaboradores.empresas)) {
      colabGrid.innerHTML = "";
      cfg.colaboradores.empresas.forEach((emp) => {
        const item = document.createElement("div");
        item.className = "colab-item";

        const wrap = document.createElement("div");
        wrap.className = "colab-logo-wrap";

        const img = document.createElement("img");
        img.src = emp.logo;
        img.alt = emp.nombre;
        img.className = `colab-logo ${emp.clase || ""}`.trim();

        const label = document.createElement("span");
        label.className = "colab-nombre";
        label.textContent = emp.nombre;

        wrap.appendChild(img);
        item.appendChild(wrap);
        item.appendChild(label);
        colabGrid.appendChild(item);
      });
    }
  }

  // 12. Animaciones de aparición suave al hacer scroll (con respaldo de seguridad para móviles)
  const revealNodes = Array.from(document.querySelectorAll("[data-reveal]"));
  if (revealNodes.length > 0 && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-anim-ready");

    const showEl = (el) => {
      const delay = Number(el.getAttribute("data-reveal-delay") || 0);
      if (delay > 0) {
        el.style.transitionDelay = `${delay}ms`;
      }
      el.classList.add("is-visible");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            showEl(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -12px 0px" }
    );

    revealNodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        showEl(el);
      } else {
        observer.observe(el);
      }
    });

    // Respaldo de seguridad al hacer scroll en iOS Safari para garantizar visibilidad al 100%
    const revealVisibleInViewport = () => {
      revealNodes.forEach((el) => {
        if (!el.classList.contains("is-visible")) {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight + 60) {
            showEl(el);
            observer.unobserve(el);
          }
        }
      });
    };
    window.addEventListener("scroll", revealVisibleInViewport, { passive: true });
    setTimeout(revealVisibleInViewport, 400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
