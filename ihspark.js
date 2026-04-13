// IHSpark - Simple ChatGPT-like Bot

import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json());

// 🔑 Apni API key yahan daalo
const openai = new OpenAI({
  apiKey: "YOUR_API_KEY_HERE",
});

// 🌐 Frontend (same file me)
app.get("/", (req, res) => {
  res.send(`
  <html>
  <head>
    <title>IHSpark Chatbot</title>
    <style>
      body { font-family: Arial; text-align: center; padding: 20px; }
      input { width: 70%; padding: 10px; }
      button { padding: 10px; }
      #chat { margin-top: 20px; }
    </style>
  </head>
  <body>

  <h2>🔥 IHSpark Chatbot</h2>

  <input id="msg" placeholder="Type your message..." />
  <button onclick="send()">Send</button>

  <div id="chat"></div>

  <script>
    async function send() {
      const msg = document.getElementById("msg").value;

      const res = await fetch("/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ message: msg })
      });

      const data = await res.json();

      document.getElementById("chat").innerHTML += 
        "<p><b>You:</b> " + msg + "</p>" +
        "<p><b>IHSpark:</b> " + data.reply + "</p>";
    }
  </script>

  </body>
  </html>
  `);
});

// 🤖 Chat API
app.post("/chat", async (req, res) => {
  const userMsg = req.body.message;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are IHSpark, a smart AI chatbot like ChatGPT." },
        { role: "user", content: userMsg }
      ],
    });

    res.json({
      reply: response.choices[0].message.content,
    });

  } catch (err) {
    res.json({ reply: "Error: API key check karo ya internet issue hai." });
  }
});

// 🚀 Server start
app.listen(3000, () => {
  console.log("🔥 IHSpark running on http://localhost:3000");
});
