const API_KEY = "90f3f4606376dc2666e3beb30e99baf5ef757824dea92eecc275fb9c13e7fae0";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();

  const { action = "rent", email = "", id_message = "", custom_name = "", domain = "mail10p.com" } = req.query;

  const map = {
    rent: `https://mail10p.com/api/mail10p/rent_email?apikey=${API_KEY}&domain=${encodeURIComponent(domain)}&custom_name=${encodeURIComponent(custom_name)}`,
    messages: `https://mail10p.com/api/mail10p/get_messages?apikey=${API_KEY}&email=${encodeURIComponent(email)}`,
    read: `https://mail10p.com/api/mail10p/read_message?apikey=${API_KEY}&id_message=${encodeURIComponent(id_message)}`
  };

  const url = map[action];
  if (!url) return res.status(400).json({ status: "error", msg: "Action không hợp lệ" });

  try {
    const r = await fetch(url);
    const text = await r.text();
    res.status(r.status).setHeader("Content-Type", "application/json; charset=utf-8").send(text);
  } catch (err) {
    res.status(502).json({ status: "error", msg: err.message || "Proxy lỗi" });
  }
}
