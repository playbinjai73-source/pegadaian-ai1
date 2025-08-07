export default async function handler(req, res) {
  const { itemName, itemCondition } = req.body;

  const prompt = `Berapa harga pasar rata-rata barang berikut di Indonesia: ${itemName} dengan kondisi: ${itemCondition}? Sebutkan estimasi harga pasar dan hitung 50% dari harga tersebut sebagai nilai taksir gadai.`;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
      }),
    });

    const data = await response.json();
    const answer = data.choices[0].message.content;

    res.status(200).json({ result: answer });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Gagal memproses estimasi." });
  }
}