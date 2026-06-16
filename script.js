const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces",
];

const astrologyMessages = [
  "You have a powerful energy that attracts positive people into your life.",
  "Your confidence will help you overcome any challenge that comes your way.",
  "A new opportunity is waiting for you just around the corner.",
  "Your kindness will make a lasting impact on someone today.",
  "You are entering a phase of growth and self-discovery.",
  "Trust your intuition because it is guiding you in the right direction.",
  "A pleasant surprise may brighten your day very soon.",
  "Your hard work is about to be recognized and appreciated.",
  "You have the strength to achieve your biggest goals.",
  "Someone close to you values your support more than you realize.",
  "Your creativity will lead you to exciting new possibilities.",
  "A positive change is approaching faster than you expect.",
  "You are capable of turning obstacles into opportunities.",
  "Your determination will inspire those around you.",
  "An exciting adventure may be waiting for you in the near future.",
  "Your optimistic attitude will attract success and happiness.",
  "A meaningful connection will bring joy into your life.",
  "You are becoming wiser with every experience you face.",
  "Your patience will soon be rewarded in unexpected ways.",
  "A moment of clarity will help you make an important decision.",
  "You have a natural ability to bring comfort to others.",
  "Your dreams are closer to reality than you think.",
  "Good fortune may arrive when you least expect it.",
  "Your unique talents will help you stand out from the crowd.",
  "A fresh beginning will open new doors for you.",
  "You are surrounded by opportunities to learn and grow.",
  "Your positive mindset will help you achieve remarkable things.",
  "Someone may enter your life and leave a meaningful impact.",
  "You have the courage to take the next step toward success.",
  "The challenges you face today will make you stronger tomorrow.",
  "The universe is encouraging you to believe in yourself and move forward.",
];

const predictions = [
  "A new opportunity will soon open a door to success for you.",
  "Someone special may bring positive energy into your life this week.",
  "Your hard work is about to be rewarded in an unexpected way.",
  "A challenge ahead will reveal a hidden strength within you.",
  "Good news related to your goals may arrive sooner than expected.",
  "Your confidence will help you make an important decision.",
  "A meaningful conversation could change your perspective.",
  "Luck may favor you when you least expect it.",
  "An exciting journey or new experience is on the horizon.",
  "Your creativity will help you solve a problem with ease.",
  "A positive change in your personal life is approaching.",
  "Trust yourself—the choices you make now will lead to growth and success.",
];

const form = document.getElementById("mainform");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("firstname").value;
  const surname = document.getElementById("surname").value;
  const date = document.getElementById("date").value;
  const month = document.getElementById("month").value;
  const year = document.getElementById("year").value;

  document.getElementById("result").textContent =
    `Hi ${name} ${surname}. your zodiac is ${zodiacSigns[month]}.  ${astrologyMessages[date]}. ${predictions[Math.abs(month - 4)]}`;
});
