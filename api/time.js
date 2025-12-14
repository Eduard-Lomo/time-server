export default function handler(req, res) {
  const now = Math.floor(Date.now() / 1000);
  res.status(200).json({ unixtime: now });
}
