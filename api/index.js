export const config = { runtime: "edge" };

export default async function handler(req) {
  const url = new URL(req.url);

  // 1. Входящие сообщения от Telegram пересылаем в вашу функцию Yandex Cloud
  if (url.pathname === "/webhook") {
    const yandexUrl = "https://yandexcloud.net";
    return fetch(yandexUrl, {
      method: req.method,
      headers: { "Content-Type": "application/json" },
      body: req.body,
      duplex: "half"
    });
  }

  // 2. Запросы к нейросети GitHub Models
  if (url.pathname === "/ai") {
    return fetch("https://github.ai", {
      method: req.method,
      headers: {
        "Content-Type": "application/json",
        "Authorization": req.headers.get("Authorization") || ""
      },
      body: req.body,
      duplex: "half"
    });
  }

  // 3. Исходящие ответы от Yandex Cloud пересылаем в Telegram API
  const tgUrl = "https://telegram.org" + url.pathname + url.search;
  return fetch(tgUrl, {
    method: req.method,
    headers: req.headers,
    body: req.method === "GET" || req.method === "HEAD" ? undefined : req.body,
    duplex: "half"
  });
}
