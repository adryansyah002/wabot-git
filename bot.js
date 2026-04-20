process.env.PATH += ";C:\\ffmpeg\\bin";

const { Client, LocalAuth, MessageMedia } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true },
});

client.on("qr", (qr) => {
  console.log("Scan this QR code with WhatsApp:");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("Bot is ready!");
});

client.on("message_create", async (message) => {
  console.log(
    `Received message from ${message.author || message.from}: ${message.body}`,
  );

  const targetChat = message.id.remote;

  // =========================
  // 📋 COMMAND: !fitur (show menu)
  // =========================
  if (message.body.toLowerCase().trim() === "!fitur") {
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

🎬 *Combo*
• bukankah ini my → audio + sticker
• wkwkwkwk → audio + sticker

📌 *Cara pakai*
- Reply gambar lalu ketik *!stiker*
- Tag orang untuk *hbd*
- Gunakan command sesuai teks

🔥 Enjoy!
`;

    await client.sendMessage(targetChat, menu);
  }

  if (message.body.toLowerCase().trim() === "!tes") {
    try {
      const media = MessageMedia.fromFilePath("./cat.jpeg");

      await client.sendMessage(targetChat, media, {
        caption: "🐱 Here is your cat!",
      });

      console.log("Image sent!");
    } catch (err) {
      console.log("Error sending image:", err);
    }
  }

  if (message.body.toLowerCase().startsWith("hbd")) {
    try {
      const mentionedIds = message.mentionedIds;

      if (mentionedIds.length > 0) {
        const media = MessageMedia.fromFilePath("./hbd.jpeg");

        await client.sendMessage(targetChat, media, {
          caption: `🎉 Happy Birthday @${mentionedIds[0].split("@")[0]}!`,
          mentions: mentionedIds,
        });

        console.log("HBD image sent with mention!");
      } else {
        await client.sendMessage(targetChat, "❌ Tag someone like: hbd @user");
      }
    } catch (err) {
      console.log("Error sending HBD:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "!stiker") {
    try {
      if (message.hasQuotedMsg) {
        const quotedMsg = await message.getQuotedMessage();

        if (quotedMsg.hasMedia) {
          const media = await quotedMsg.downloadMedia();

          if (media.mimetype.startsWith("image")) {
            await client.sendMessage(targetChat, media, {
              sendMediaAsSticker: true,
              stickerAuthor: "My Bot",
              stickerName: "Sticker",
            });

            console.log("Sticker created from reply!");
          } else {
            await client.sendMessage(targetChat, "❌ Reply must be an image!");
          }
        } else {
          await client.sendMessage(targetChat, "❌ No media found in reply!");
        }
      } else {
        await client.sendMessage(
          targetChat,
          "❌ Reply to an image with !stiker",
        );
      }
    } catch (err) {
      console.log("Error making sticker:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "!1") {
    try {
      const media = MessageMedia.fromFilePath("./stecu.mp4");

      await client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Animated Sticker",
      });

      console.log("Animated sticker sent!");
    } catch (err) {
      console.log("Error sending animated sticker:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "wkwkwkwk") {
    try {
      const audio = MessageMedia.fromFilePath("./wkwkwk.ogg");

      await client.sendMessage(targetChat, audio, {
        sendAudioAsVoice: true,
      });

      const media = MessageMedia.fromFilePath("./wkwkwk.mp4");

      await client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Animated Sticker",
      });

      console.log("Animated sticker sent!");
    } catch (err) {
      console.log("Error sending animated sticker:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "kabur ada admin") {
    try {
      const media = MessageMedia.fromFilePath("./admin.mp4");

      await client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Animated Sticker",
      });

      console.log("Animated sticker sent!");
    } catch (err) {
      console.log("Error sending animated sticker:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "hore") {
    try {
      const media = MessageMedia.fromFilePath("./hore.mp4");

      await client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Animated Sticker",
      });

      console.log("Animated sticker sent!");
    } catch (err) {
      console.log("Error sending animated sticker:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "boonk") {
    try {
      const media = MessageMedia.fromFilePath("./boonk.mp4");

      await client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Animated Sticker",
      });

      console.log("Animated sticker sent!");
    } catch (err) {
      console.log("Error sending animated sticker:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "kpn yh") {
    try {
      const media = MessageMedia.fromFilePath("./kpnyh.jpeg");

      await client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Animated Sticker",
      });

      console.log("Animated sticker sent!");
    } catch (err) {
      console.log("Error sending animated sticker:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "apcb") {
    try {
      const media = MessageMedia.fromFilePath("./apcb.mp4");

      await client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Animated Sticker",
      });

      console.log("Animated sticker sent!");
    } catch (err) {
      console.log("Error sending animated sticker:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "cdih") {
    try {
      const media = MessageMedia.fromFilePath("./cdih.mp4");

      await client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Animated Sticker",
      });

      console.log("Animated sticker sent!");
    } catch (err) {
      console.log("Error sending animated sticker:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "hell nah") {
    try {
      const media = MessageMedia.fromFilePath("./hellnah.mp4");

      await client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Animated Sticker",
      });

      console.log("Animated sticker sent!");
    } catch (err) {
      console.log("Error sending animated sticker:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "!marah") {
    try {
      const media = MessageMedia.fromFilePath("./marah.jpeg");

      await client.sendMessage(targetChat, media, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "Animated Sticker",
      });

      console.log("Animated sticker sent!");
    } catch (err) {
      console.log("Error sending animated sticker:", err);
    }
  }

  // =========================
  // 🔊 COMMAND: nguakak cik (play sound)
  // =========================
  if (message.body.toLowerCase().trim() === "nguakak cik") {
    try {
      const media = MessageMedia.fromFilePath("./nguakak.ogg");

      await client.sendMessage(targetChat, media, {
        sendAudioAsVoice: true,
      });

      console.log("Audio sent!");
    } catch (err) {
      console.log("Error sending audio:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "faaah") {
    try {
      const media = MessageMedia.fromFilePath("./faaah.ogg");

      await client.sendMessage(targetChat, media, {
        sendAudioAsVoice: true,
      });

      console.log("Audio sent!");
    } catch (err) {
      console.log("Error sending audio:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "mourah cik") {
    try {
      const media = MessageMedia.fromFilePath("./mourah.ogg");

      await client.sendMessage(targetChat, media, {
        sendAudioAsVoice: true,
      });

      console.log("Audio sent!");
    } catch (err) {
      console.log("Error sending audio:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "acumalaka") {
    try {
      const media = MessageMedia.fromFilePath("./acumalaka.ogg");

      await client.sendMessage(targetChat, media, {
        sendAudioAsVoice: true,
      });

      console.log("Audio sent!");
    } catch (err) {
      console.log("Error sending audio:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "hihihiha") {
    try {
      const media = MessageMedia.fromFilePath("./hihihiha.ogg");

      await client.sendMessage(targetChat, media, {
        sendAudioAsVoice: true,
      });

      console.log("Audio sent!");
    } catch (err) {
      console.log("Error sending audio:", err);
    }
  }

  if (message.body.toLowerCase().trim() === "bukankah ini my") {
    try {
      const audio = MessageMedia.fromFilePath("./my.ogg");

      await client.sendMessage(targetChat, audio, {
        sendAudioAsVoice: true,
      });

      const sticker = MessageMedia.fromFilePath("./my.mp4");

      await client.sendMessage(targetChat, sticker, {
        sendMediaAsSticker: true,
        stickerAuthor: "My Bot",
        stickerName: "My Sticker",
      });

      console.log("Audio + Sticker sent!");
    } catch (err) {
      console.log("Error sending combo:", err);
    }
  }

  // =========================
  // 📤 COMMAND: kirim @number
  // =========================
  if (message.body.toLowerCase().startsWith("kirim @")) {
    try {
      const text = message.body;

      // Extract number after @
      const number = text.split("@")[1].trim().split(" ")[0];

      if (!number) {
        return await client.sendMessage(
          targetChat,
          "❌ Format: kirim @08123456789",
        );
      }

      // Convert 08 → 628 format (Indonesia)
      let formattedNumber = number;
      if (number.startsWith("0")) {
        formattedNumber = "62" + number.slice(1);
      }

      const waNumber = formattedNumber + "@c.us";

      const media = MessageMedia.fromFilePath("./kirim.jpeg");

      // Send text
      await client.sendMessage(waNumber, "📩 Pesan dari bot!");

      // Send image
      await client.sendMessage(waNumber, media, {
        caption: "🐱 Ini gambar dari bot!",
      });

      await client.sendMessage(targetChat, "✅ Pesan berhasil dikirim!");
      console.log("Sent to:", waNumber);
    } catch (err) {
      console.log("Error kirim:", err);
      await client.sendMessage(targetChat, "❌ Gagal kirim pesan!");
    }
  }
});

client.initialize();
