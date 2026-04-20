process.env.PATH += ";C:\\ffmpeg\\bin";

const WEATHER_API_KEY = "02a4bda262c3c35c172290e971908a6b";

const axios = require("axios");

const { Client, LocalAuth, MessageMedia } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true },
});

async function createTextStickerImage(text) {
  try {
    const url = `https://aqul-brat.hf.space/api/brat?text=${encodeURIComponent(text)}`;
    const response = await axios.get(url, { responseType: "arraybuffer" });
    return Buffer.from(response.data).toString("base64");
  } catch (error) {
    console.error("Gagal mengambil gambar dari API Brat:", error);
    throw error;
  }
}

// ================= WEATHER FUNCTION (UPDATED) =================
async function getWeather(cityInput) {
  try {
    let city = cityInput
      .toLowerCase()
      .replace("kabupaten ", "")
      .replace("kota ", "")
      .trim();

    let lat, lon, name;

    // 🔹 1. Try OpenWeather Geocoding
    const geo = await axios.get(
      `https://api.openweathermap.org/geo/1.0/direct?q=${city},ID&limit=1&appid=${WEATHER_API_KEY}`,
    );

    if (geo.data.length) {
      lat = geo.data[0].lat;
      lon = geo.data[0].lon;
      name = geo.data[0].name;
    } else {
      // 🔹 2. Fallback OpenStreetMap (NO manual map needed)
      const osm = await axios.get(
        `https://nominatim.openstreetmap.org/search?q=${city},Indonesia&format=json&limit=1`,
        {
          headers: {
            "User-Agent": "MyWhatsAppBot/1.0",
          },
        },
      );

      if (!osm.data.length) {
        return "❌ Lokasi tidak ditemukan!";
      }

      lat = osm.data[0].lat;
      lon = osm.data[0].lon;
      name = osm.data[0].display_name.split(",")[0];
    }

    // 🔹 3. Get Weather
    const weather = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric&lang=id`,
    );

    const data = weather.data;

    return `🌦️ *Cuaca di ${name}*
🌡️ Suhu: ${data.main.temp}°C
🤔 Terasa: ${data.main.feels_like}°C
☁️ Kondisi: ${data.weather[0].description}
💧 Kelembapan: ${data.main.humidity}%
🌬️ Angin: ${data.wind.speed} m/s`;
  } catch (err) {
    console.log("ERROR:", err.response?.data || err.message);
    return "❌ Error ambil cuaca!";
  }
}
// ============================================================

client.on("qr", (qr) => {
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("Bot is ready!");
});

client.on("message_create", async (message) => {
  const text = message.body.toLowerCase().trim();
  const targetChat = message.id.remote;

  console.log(
    `Received message from ${message.author || message.from}: ${message.body}`,
  );

  if (!text) return;

  const stickerCommands = {
    "kabur ada admin": "./admin.mp4",
    hore: "./hore.mp4",
    boonk: "./boonk.mp4",
    "kpn yh": "./kpnyh.jpeg",
    apcb: "./apcb.mp4",
    cdih: "./cdih.mp4",
    "hell nah": "./hellnah.mp4",
    "!marah": "./marah.jpeg",
    wleee: "./rere.jpeg",
    "titip iir": "./iir.jpeg",
  };

  const soundCommands = {
    "nguakak cik": "./nguakak.ogg",
    faaah: "./faaah.ogg",
    "mourah cik": "./mourah.ogg",
    acumalaka: "./acumalaka.ogg",
    hihihiha: "./hihihiha.ogg",
  };

  if (text === "!fitur") {
    const menu = `
🤖 *AMBATUBOT 1.0*

🐱 *Basic*
• !tes → kirim gambar kucing

🎉 *Fun*
• hbd @user → ucapan ulang tahun + gambar

🧷 *Sticker*
• !stiker → reply gambar jadi sticker
• !1 → sticker animasi (stecu)
• kabur ada admin → sticker
• hore → sticker
• boonk → sticker
• kpn yh → sticker
• apcb → sticker
• cdih → sticker
• hell nah → sticker
• !marah → sticker

🔊 *Sound*
• nguakak cik → voice note
• faaah → voice note
• mourah cik → voice note
• hihihiha → voice note
• acumalaka → voice note

🌦️ *Weather*
• cuaca <daerah>
  contoh: cuaca jember

🎬 *Combo*
• bukankah ini my → audio + sticker
• wkwkwkwk → audio + sticker

📌 *Cara pakai*
- Reply gambar lalu ketik *!stiker*
- Tag orang untuk *hbd*
- Gunakan command sesuai teks

🔥 Enjoy!
`;
    return client.sendMessage(targetChat, menu);
  }

  if (text === "!tes") {
    const media = MessageMedia.fromFilePath("./cat.jpeg");
    return client.sendMessage(targetChat, media, {
      caption: "🐱 Here is your cat!",
    });
  }

  if (text.startsWith("hbd")) {
    const mentionedIds = message.mentionedIds;

    if (!mentionedIds.length) {
      return client.sendMessage(targetChat, "❌ Tag someone like: hbd @user");
    }

    const media = MessageMedia.fromFilePath("./hbd.jpeg");

    return client.sendMessage(targetChat, media, {
      caption: `🎉 Happy Birthday @${mentionedIds[0].split("@")[0]}!`,
      mentions: mentionedIds,
    });
  }

  if (text === "!stiker") {
    let media;

    // 1. If user sends media directly
    if (message.hasMedia) {
      media = await message.downloadMedia();
    }
    // 2. If user replies to a message
    else if (message.hasQuotedMsg) {
      const quotedMsg = await message.getQuotedMessage();

      if (!quotedMsg.hasMedia) {
        return client.sendMessage(targetChat, "❌ No media found in reply!");
      }

      media = await quotedMsg.downloadMedia();
    }
    // 3. No media at all
    else {
      return client.sendMessage(
        targetChat,
        "❌ Send or reply to an image/GIF/video with !stiker",
      );
    }

    // Validate media type
    if (
      !media.mimetype.startsWith("image") &&
      !media.mimetype.startsWith("video")
    ) {
      return client.sendMessage(
        targetChat,
        "❌ Only image or GIF/video supported!",
      );
    }

    // Send as sticker
    return client.sendMessage(targetChat, media, {
      sendMediaAsSticker: true,
      stickerAuthor: "My Bot",
      stickerName: "Sticker",
    });
  }

  if (text === "!1") {
    const media = MessageMedia.fromFilePath("./stecu.mp4");
    return client.sendMessage(targetChat, media, {
      sendMediaAsSticker: true,
    });
  }

  if (text === "wkwkwkwk") {
    const audio = MessageMedia.fromFilePath("./wkwkwk.ogg");
    const sticker = MessageMedia.fromFilePath("./wkwkwk.mp4");

    await client.sendMessage(targetChat, audio, {
      sendAudioAsVoice: true,
    });

    await new Promise((r) => setTimeout(r, 700));

    return client.sendMessage(targetChat, sticker, {
      sendMediaAsSticker: true,
    });
  }

  if (stickerCommands[text]) {
    const media = MessageMedia.fromFilePath(stickerCommands[text]);
    return client.sendMessage(targetChat, media, {
      sendMediaAsSticker: true,
      stickerAuthor: "My Bot",
      stickerName: "Sticker",
    });
  }

  if (soundCommands[text]) {
    const media = MessageMedia.fromFilePath(soundCommands[text]);
    return client.sendMessage(targetChat, media, {
      sendAudioAsVoice: true,
    });
  }

  if (text === "bukankah ini my") {
    const audio = MessageMedia.fromFilePath("./my.ogg");
    const sticker = MessageMedia.fromFilePath("./my.mp4");

    await client.sendMessage(targetChat, audio, {
      sendAudioAsVoice: true,
    });

    await new Promise((r) => setTimeout(r, 700));

    return client.sendMessage(targetChat, sticker, {
      sendMediaAsSticker: true,
    });
  }

  if (text === "!kicaw") {
    const audio = MessageMedia.fromFilePath("./kicaw.ogg");
    const sticker = MessageMedia.fromFilePath("./kicaw.mp4");

    await client.sendMessage(targetChat, audio, {
      sendAudioAsVoice: true,
    });

    await new Promise((r) => setTimeout(r, 700));

    return client.sendMessage(targetChat, sticker, {
      sendMediaAsSticker: true,
    });
  }

  if (text === "wilson") {
    const audio = MessageMedia.fromFilePath("./wilson.ogg");
    const sticker = MessageMedia.fromFilePath("./wilson.jpeg");

    await client.sendMessage(targetChat, audio, {
      sendAudioAsVoice: true,
    });

    await new Promise((r) => setTimeout(r, 700));

    return client.sendMessage(targetChat, sticker, {
      sendMediaAsSticker: true,
    });
  }

  if (text.startsWith("cuaca ")) {
    const city = text.replace("cuaca ", "").trim();

    if (!city) {
      return client.sendMessage(targetChat, "❌ Contoh: cuaca malang");
    }

    const weather = await getWeather(city);

    // 🔹 kirim text dulu
    await client.sendMessage(targetChat, weather);

    // 🔹 kirim sticker akupergi.mp4
    const sticker = MessageMedia.fromFilePath("./akupergi.mp4");

    return client.sendMessage(targetChat, sticker, {
      sendMediaAsSticker: true,
      stickerAuthor: "My Bot",
      stickerName: "Cuaca",
    });
  }

  if (text.startsWith("!tts ")) {
    try {
      const input = text.replace("!tts ", "").trim();

      if (!input) {
        return client.sendMessage(targetChat, "❌ Contoh: !tts halo dunia");
      }

      const base64 = await createTextStickerImage(input);

      const media = new MessageMedia("image/png", base64);

      return client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Brat Style",
      });
    } catch (err) {
      console.log(err);
      return client.sendMessage(targetChat, "❌ Gagal buat sticker!");
    }
  }

  if (text.startsWith("kirim @")) {
    try {
      const number = text.split("@")[1].trim().split(" ")[0];

      if (!number) {
        return await client.sendMessage(
          targetChat,
          "❌ Format: kirim @08123456789",
        );
      }

      let formattedNumber = number;
      if (number.startsWith("0")) {
        formattedNumber = "62" + number.slice(1);
      }

      const waNumber = formattedNumber + "@c.us";
      const media = MessageMedia.fromFilePath("./kirim.jpeg");

      await client.sendMessage(waNumber, "📩 Pesan dari bot!");
      await client.sendMessage(waNumber, media, {
        caption: "🐱 Ini gambar dari bot!",
      });

      await client.sendMessage(targetChat, "✅ Pesan berhasil dikirim!");
    } catch (err) {
      console.log(err);
      await client.sendMessage(targetChat, "❌ Gagal kirim pesan!");
    }
  }
});

client.initialize();
