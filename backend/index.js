import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/", (req, res) => {
  res.send("AI Document Generator Backend Running");
});

app.post("/generate", async (req, res) => {
  try {
    const { docType, content } = req.body;

    if (!content) {
      return res.status(400).json({ error: "Content is required" });
    }

    // Generate AI document
    const completion = await openai.chat.completions.create({
      model: "gpt-4",
      messages: [
        {
          role: "user",
          content: `Create a ${docType} with the following content:\n${content}\nFormat it professionally.`,
        },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const output = completion.choices[0].message.content;

    res.json({ output });
  } catch (error) {
    console.error("Error generating document:", error);
    res.status(500).json({ error: "Failed to generate document" });
  }
});

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`);
});
