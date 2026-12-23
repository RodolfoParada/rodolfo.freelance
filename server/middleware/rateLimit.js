"use strict";

const rateLimit = require("express-rate-limit");

/** Límite general para toda la API. */
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, message: "Demasiadas solicitudes. Inténtalo más tarde." }
});

/** Límite estricto para el envío del formulario (anti-spam). */
const CONTACT_WINDOW_MS = 15 * 60 * 1000; // 15 minutos

const contactLimiter = rateLimit({
  windowMs: CONTACT_WINDOW_MS,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {
    // Segundos que faltan para volver a enviar: el front los usa en la cuenta regresiva.
    const resetTime = req.rateLimit && req.rateLimit.resetTime;
    const retryAfter = resetTime
      ? Math.max(1, Math.ceil((resetTime.getTime() - Date.now()) / 1000))
      : Math.ceil(CONTACT_WINDOW_MS / 1000);
    res.set("Retry-After", String(retryAfter));
    res.status(429).json({
      ok: false,
      message: "Has enviado demasiados mensajes. Espera unos minutos e inténtalo de nuevo.",
      retryAfter
    });
  }
});

module.exports = { generalLimiter, contactLimiter };
