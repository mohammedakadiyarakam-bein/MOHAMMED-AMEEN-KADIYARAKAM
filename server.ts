import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("GEMINI_API_KEY environment variable is not defined. Using smart local backup response engine.");
}

// API endpoint for chat
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages array is required." });
    }

    if (!ai) {
      // Return a professional mock message if no API key is provided yet
      const lastUserMsg = messages[messages.length - 1]?.content || "";
      const isArabic = /[\u0600-\u06FF]/.test(lastUserMsg);
      
      let reply = "";
      if (isArabic) {
        if (lastUserMsg.includes("سعر") || lastUserMsg.includes("بكم") || lastUserMsg.includes("اشتراك")) {
          reply = "تتراوح أسعار الاشتراكات لدينا من 30 دولار (اشتراك 3 أشهر للباقة الأساسية) وتتوزع على باقات: Connect (30$), Together (45$), Premium (54$), Ultimate (102$). تكلفة الريسيفر العادي 60$ والـ 4K VIP الذكي 120$. يسعدنا تأكيد طلبك عبر واتساب لتوصيل وتفعيل فوري بجدة!";
        } else if (lastUserMsg.includes("عطل") || lastUserMsg.includes("خطأ") || lastUserMsg.includes("كرت") || lastUserMsg.includes("إشارة")) {
          reply = "لحل مشاكل الكرت مثل 'خطأ 14'، يرجى مسح الشريحة الذهبية برفق وإعادة إدخال الكرت بحيث تكون الشريحة للأسفل، ثم اترك الجهاز على قناة كرتون نتورك أو القناة الأولى لمدة 10 دقائق لتحديث الإشارة. إذا استمرت المشكلة، يمكننا إرسال فني تركيب متخصص فوراً بجدة.";
        } else {
          reply = "مرحباً بك في دعم بي إن سبورتس المعتمد بجدة! يمكنني مساعدتك في حساب تكلفة تجديد اشتراكك، ترتيب فني لتركيب أو صيانة الأطباق الإشارة بحي السكن بجدة، وحل مشكلات كروت البث. كيف يمكنني خدمتك اليوم؟";
        }
      } else {
        if (lastUserMsg.toLowerCase().includes("price") || lastUserMsg.toLowerCase().includes("cost") || lastUserMsg.toLowerCase().includes("how much")) {
          reply = "Our stand-out beIN subscriptions start at just $30 for a 3-month package. Our decoder receivers are priced at $60 structure for Standard HD, and $120 for VIP 4K. What packages are you leaning towards? We can arrange same-day delivery anywhere in Jeddah!";
        } else if (lastUserMsg.toLowerCase().includes("error") || lastUserMsg.toLowerCase().includes("signal") || lastUserMsg.toLowerCase().includes("card")) {
          reply = "For SmartCard Error 14, please remove the card, wipe the metallic chip with a microfibre cloth, re-insert it chip-down, and wait on channel 1 for 10 minutes. If Nilesat/Es'hailSat signal is weak, let us know your neighborhood in Jeddah so we can dispatch a professional local technician.";
        } else {
          reply = "Ahlan! Welcome to beIN Premium support Jeddah. I can help configure your device, troubleshoot signal / Card Error 14, or dispatch a technician to your neighborhood in Jeddah. How can I assist you today?";
        }
      }
      return res.json({ reply });
    }

    // Format the history for Gemini
    const systemInstruction = 
      "You are the official beIN Sports Premium Support AI assistant located in Jeddah, Saudi Arabia.\n" +
      "Your objective is to provide expert assistance on subscriptions, pricing, hardware accessories, and technical support in Jeddah.\n" +
      "Key details you must know:\n" +
      "1. Receiver Hardware Costs: VIP 4K space-grade box is $120. Standard HD box is $60.\n" +
      "2. Subscription Package pricing structure:\n" +
      "   - beIN Connect (Streaming): 3-Months: $30, 6-Months: $60, Annual: $120\n" +
      "   - Together (Family): 3-Months: $45, 6-Months: $90, Annual: $180\n" +
      "   - Premium (Sports + Movies): 3-Months: $54, 6-Months: $108, Annual: $216\n" +
      "   - Ultimate (Elite 4K UHD): 3-Months: $102, 6-Months: $204, Annual: $408\n" +
      "3. Common Tech Issues:\n" +
      "   - 'Card Error 14': Wipe chip with soft cloth, insert chip-down / face-in, keep on channel 1. If recurring, trigger signal refresh via WhatsApp link or request Jeddah technician dispatch.\n" +
      "   - 'No Signal': Check Nilesat 7W or Es'hailSat 26E coax connection at back of receiver, verify dish isn't dusty/shifted.\n" +
      "4. Service dispatch covers Jeddah districts: Al-Safa, Al-Shati, Al-Naeem, Al-Andalus, Al-Hamra, Obhur (North/South), Al-Zahra, Al-Ruwais, etc. Same-day team can be dispatched immediately.\n" +
      "5. Adopt a highly helpful, accommodating, professional brand tone. You represent beIN Sports. Respond courteously in the language of the user's message (Arabic or English). Keep answers relatively concise and highly practical.";

    // Convert messages structure to what ai.models.generateContent expects
    const contents: any[] = [];
    messages.forEach((msg) => {
      contents.push({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }]
      });
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ reply: response.text || "I am here to help you." });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ error: error.message || "Internal server error" });
  }
});

// Vite middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
