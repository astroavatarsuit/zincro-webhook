// /src/pages/api/webhook.js

export default async function handler(req, res) {
  const VERIFY_TOKEN = "zincro2025"; // Token que Meta valida

  // 1. VERIFICACIÓN GET DE META
  if (req.method === "GET") {
    const mode = req.query["hub.mode"];
    const token = req.query["hub.verify_token"];
    const challenge = req.query["hub.challenge"];

    if (mode === "subscribe" && token === VERIFY_TOKEN) {
      console.log("WEBHOOK VERIFIED OK");
      return res.status(200).send(challenge);
    } else {
      return res.status(403).send("Verification failed");
    }
  }

  // 2. POST — RECIBIR EVENTO Y REENVIAR A MAKE
  if (req.method === "POST") {
    console.log("EVENTO RECIBIDO:", JSON.stringify(req.body, null, 2));

    // Reenviar a tu webhook de Make
    try {
      await fetch("https://hook.us2.make.com/gevdsmvkp6pbeqx65e45pqj2hodfo1wt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body)
      });

      console.log("Evento reenviado a Make correctamente");
    } catch (error) {
      console.error("Error al reenviar a Make:", error);
    }

    // Respuesta obligatoria a Meta
    return res.status(200).send("EVENT_RECEIVED");
  }

  return res.status(405).send("Method Not Allowed");
}
