const copyBtn = document.getElementById("copyBtn");

copyBtn.addEventListener("click", () => {
  const text = `
Yeh sirf ek project nahi, ek real-life problem ka digital solution hai.
AI ke zariye kisi ke liye life easy banana — that’s real impact.
Har student apna creative angle laa sakta hai — notifications, health tips, reminders.
Goal: Ek simple, secure, aur helpful solution banana that makes healthcare management easier for everyone.
Disclaimer: AI is for understanding only, not for medical advice.
Roman Urdu: Yeh AI sirf samajhne ke liye hai, ilaaj ke liye nahi.
  `;
  navigator.clipboard.writeText(text);
  copyBtn.textContent = "✅ Copied!";
  setTimeout(() => (copyBtn.textContent = "📋 Copy Text"), 1500);
});
