// Dhadha Game - Bangla riddle quiz
// Run: node dhadha.js
// Thik uttor dile +10 balance, bhul uttor dile warning.

const readline = require("readline");

const riddles = [
  // ===== Islamic (43) =====
  { c: "Islamic", q: "Kaba ghor kon rong-er kapor diye dhaka?", a: ["kalo", "kala", "black"] },
  { c: "Islamic", q: "Quran-e moto ta surah ache?", a: ["114"] },
  { c: "Islamic", q: "Ek din-e koto bar namaz pora hoy?", a: ["5", "panch", "pach"] },
  { c: "Islamic", q: "Fajr-er namaz koto rakat?", a: ["2", "dui"] },
  { c: "Islamic", q: "Maghrib-er namaz koto rakat?", a: ["3", "tin"] },
  { c: "Islamic", q: "Jummah-r namaz koto rakat (fard)?", a: ["2", "dui"] },
  { c: "Islamic", q: "Rozar sheshe kon phol diye iftar kora hoy?", a: ["khejur", "khejor", "date"] },
  { c: "Islamic", q: "Islamic calendar-er shesh mash kon ta?", a: ["zilhajj", "zilhaj", "zilhajjah"] },
  { c: "Islamic", q: "Islamic calendar-er prothom mash kon ta?", a: ["muharram", "muharam"] },
  { c: "Islamic", q: "Ramadan kon number mash?", a: ["9", "nobom", "noy"] },
  { c: "Islamic", q: "Shesh nabi kake bola hoy?", a: ["muhammad", "mohammad", "muhammod"] },
  { c: "Islamic", q: "Jahaj banano nabi-r naam ki?", a: ["nuh", "noah"] },
  { c: "Islamic", q: "Agun theke bachano nabi-r naam ki?", a: ["ibrahim", "ebrahim"] },
  { c: "Islamic", q: "Lathi shap hoye gelo jar, se kon nabi?", a: ["musa", "moosa"] },
  { c: "Islamic", q: "Mache jar pet-e dhuke gechhilen, se kon nabi?", a: ["yunus", "unus", "yunush"] },
  { c: "Islamic", q: "Wahi niye ashto je fereshta, tar naam?", a: ["jibrail", "jebrail", "jibril"] },
  { c: "Islamic", q: "Mosjid-e dhukar aage ki khule rakhte hoy?", a: ["juta", "jota", "joota"] },
  { c: "Islamic", q: "Kon mashe roza rakha hoy?", a: ["ramadan", "ramzan", "ramjan"] },
  { c: "Islamic", q: "Makkah-r ei mosjid-er shongkhipto naam ki?", a: ["haram", "masjidul haram", "masjid al haram"] },
  { c: "Islamic", q: "Eid koyti?", a: ["2", "dui", "duti"] },
  { c: "Islamic", q: "Hajj kon mashe hoy?", a: ["zilhajj", "zilhaj", "zilhajjah"] },
  { c: "Islamic", q: "Quran kon bhashay nazil hoyechhe?", a: ["arabi", "arabic", "arabi bhasha"] },
  { c: "Islamic", q: "Zakat-er shotangsho koto?", a: ["2.5", "2.5%", "dhai", "adhai"] },
  { c: "Islamic", q: "Allah-r koto ta sundor naam ache?", a: ["99"] },
  { c: "Islamic", q: "Eid-e manush ki notun jinish poreche (shadharon)?", a: ["notun", "naya", "notun poshak", "notun kapor"] },
  { c: "Islamic", q: "Kaba-r ek kone ki kalo patthor ache?", a: ["hajar", "hajr", "hajar aswad", "hajarul aswad"] },
  { c: "Islamic", q: "Namaz-er age ki kore hath-pa dhui?", a: ["ojoo", "oju", "wudu"] },
  { c: "Islamic", q: "Quran nazil shuru hoyechhilo kon raate?", a: ["kadr", "qadr", "lailatul kadr", "kadar"] },
  { c: "Islamic", q: "Khawar shuru te ki bole?", a: ["bismillah"] },
  { c: "Islamic", q: "Namaz-er shuru te ki bola hoy?", a: ["allahu akbar", "takbir"] },
  { c: "Islamic", q: "Namaz-er shesh e ki bola hoy?", a: ["salam", "assalamu alaikum", "assalamualaikum"] },
  { c: "Islamic", q: "Sahar khawar shomoy ki bole?", a: ["sehri", "shehri", "sahri"] },
  { c: "Islamic", q: "Mosjid-er shamne jaaga ke ki bole?", a: ["mihrab", "mehrab"] },
  { c: "Islamic", q: "Haj-er shomoy kon poshak poro?", a: ["ihram", "ehram"] },
  { c: "Islamic", q: "Islam-er shesh kitab ki?", a: ["quran", "kuran", "koran"] },
  { c: "Islamic", q: "Quran-e koto para?", a: ["30", "tirish", "tis"] },
  { c: "Islamic", q: "Quran-er prothom surah ki?", a: ["fatiha", "al fatiha", "alfatiha"] },
  { c: "Islamic", q: "Quran-er shobcheye boro surah ki?", a: ["baqarah", "al baqarah", "baqara", "bakara"] },
  { c: "Islamic", q: "Nabi Muhammad (s.) kon shohor-e jonmo nen?", a: ["makkah", "mecca", "makka"] },
  { c: "Islamic", q: "Nabi Muhammad (s.) kon shohor-e hijrot koren?", a: ["madina", "madinah", "medina"] },
  { c: "Islamic", q: "Pita chhara jonmo nioye jonmo nen je nabi, tar naam ki?", a: ["isa", "jesus", "ishu", "isha"] },
  { c: "Islamic", q: "Nabi Muhammad (s.) koto bochhor boyosh-e nobuwat peyechen?", a: ["40", "chollish"] },
  { c: "Islamic", q: "Allah kon jinish diye Adam (a.s.)-ke toiri korechhilen?", a: ["mati", "matir", "clay", "soil"] },

  // ===== Funny (17) =====
  { c: "Funny", q: "Raat e jege thaki, din-e ghumai; ami ke?", a: ["chand", "chad", "moon"] },
  { c: "Funny", q: "Tomar shathe thake, kintu tomar bhai na; ki?", a: ["chhaya", "chaya", "shadow"] },
  { c: "Funny", q: "Chole jay, kintu pa nai; ki?", a: ["shomoy", "somoy", "time"] },
  { c: "Funny", q: "Mukh ache, kotha bole na, shomoy bole; ki?", a: ["ghori", "ghari", "clock"] },
  { c: "Funny", q: "Matha-y thake, bhari nai; ki?", a: ["tupi", "topi", "cap", "hat"] },
  { c: "Funny", q: "Pani-te bhashe, gay-e pani lage na; ki?", a: ["hash", "hans", "duck"] },
  { c: "Funny", q: "Sobar chhobi dekhai, nijer chhobi dekhai na; ki?", a: ["aaynaa", "ayna", "arshi", "mirror"] },
  { c: "Funny", q: "Pakha ache, kintu ud-te pare na; ki?", a: ["pankha", "fan"] },
  { c: "Funny", q: "Chokh ache, dekhte pay na; ki?", a: ["alu", "aloo", "potato"] },
  { c: "Funny", q: "Daat ache, kintu kamray na; ki?", a: ["chirunni", "chiruni", "chirooni", "comb"] },
  { c: "Funny", q: "Ghor-er upor ki thake, jeta chhade?", a: ["chhad", "chad", "roof"] },
  { c: "Funny", q: "Bhor-e bajey, ghum bhangay; ki?", a: ["alarm"] },
  { c: "Funny", q: "Mishti, kintu chini noy, gaach theke ashey; ki?", a: ["modhu", "madhu", "honey", "gur"] },
  { c: "Funny", q: "Ek kaan diye dhuke, arek kaan diye ber hoy; ki?", a: ["kotha", "katha"] },
  { c: "Funny", q: "Ami jaanil, kintu kotha bole na; ki?", a: ["boi", "bai", "kitab", "book"] },
  { c: "Funny", q: "Ghor-e thake, kintu jekhane jay shekhane chabi lagay; ki?", a: ["chabi", "chaabi", "key"] },
  { c: "Funny", q: "Shob shune kintu kichu bole na; ki?", a: ["deyal", "dewal", "wall"] },

  // ===== Romantic (10) =====
  { c: "Romantic", q: "Ekta shobdo, je dui manush-ke ek kore; ki?", a: ["prem", "bhalobasha", "love"] },
  { c: "Romantic", q: "Chokh bondho korleo jar mukh mone pore; ke?", a: ["priyo", "priyotoma", "tumi"] },
  { c: "Romantic", q: "Shobcheye bhalobashar din kon tarikh?", a: ["14", "14 feb", "14 february", "valentine", "valentines"] },
  { c: "Romantic", q: "Dui hridoy ek hoye jay je shobdo diye; ki?", a: ["biye", "bibaho", "marriage"] },
  { c: "Romantic", q: "Ekta fool, jar naam bhalobashar protik; ki?", a: ["golap", "gulap", "rose"] },
  { c: "Romantic", q: "Bhalobashar rong, je rong hridoye jole; ki?", a: ["lal", "red"] },
  { c: "Romantic", q: "Jei kotha bolar jonno shobai opekkha kore; ki?", a: ["ami tomay bhalobashi", "bhalobashi", "i love you"] },
  { c: "Romantic", q: "Jokhon dui jon ek shathe thake, tokhon ki hoy?", a: ["shukh", "sukh", "shukhi"] },
  { c: "Romantic", q: "Kon jinish dile bhalobashar kotha bola hoy, kintu kotha bole na; ki?", a: ["chithi", "chiti", "letter"] },
  { c: "Romantic", q: "Chand-er moto mukh, tara-r moto chokh; ke?", a: ["priyo", "priyotoma", "tumi"] },

  // ===== General (30) =====
  { c: "General", q: "Ek shoptahe koto din?", a: ["7", "shat", "saat"] },
  { c: "General", q: "Ek shoptahe koto ghonta?", a: ["168"] },
  { c: "General", q: "Ek bochhor-e koto mash?", a: ["12", "baro", "bara"] },
  { c: "General", q: "Ek bochhor-e koto din?", a: ["365"] },
  { c: "General", q: "Ek bochhor-e koto ritu?", a: ["6", "chhoy", "chhoyti"] },
  { c: "General", q: "Ek shotabdi-te koto bochhor?", a: ["100", "shoto"] },
  { c: "General", q: "Ek dashak-e koto bochhor?", a: ["10", "dosh"] },
  { c: "General", q: "Ek din-e koto ghonta?", a: ["24", "chobbish"] },
  { c: "General", q: "Ek ghonta-y koto minute?", a: ["60", "shatt"] },
  { c: "General", q: "Ek ghonta-y koto second?", a: ["3600"] },
  { c: "General", q: "Ek kilogram-e koto gram?", a: ["1000", "ek hajar"] },
  { c: "General", q: "Ek hat-e koto angul?", a: ["5", "panch", "pach"] },
  { c: "General", q: "Ek jora haat-e koto angul?", a: ["10", "dosh"] },
  { c: "General", q: "Ekta triangle-er koto kon?", a: ["3", "tin"] },
  { c: "General", q: "Ekta chokor-er koto kon?", a: ["4", "char"] },
  { c: "General", q: "Bangladesh-er jatiyo phul ki?", a: ["shapla", "water lily"] },
  { c: "General", q: "Bangladesh-er jatiyo pakhi ki?", a: ["doel", "dhol", "magpie robin"] },
  { c: "General", q: "Bangladesh-er jatiyo fol ki?", a: ["kanthal", "kathal", "jackfruit"] },
  { c: "General", q: "Bangladesh-er jatiyo gaach ki?", a: ["aam", "am", "mango"] },
  { c: "General", q: "Bangladesh-er rajdhani kon shohor?", a: ["dhaka"] },
  { c: "General", q: "Pakistan-er rajdhani kon shohor?", a: ["islamabad"] },
  { c: "General", q: "China-r rajdhani kon shohor?", a: ["beijing", "peking", "bejing"] },
  { c: "General", q: "Shurjo kon dik-e othe?", a: ["purbo", "purbe", "east"] },
  { c: "General", q: "Lal grah-er naam ki?", a: ["mongol", "mangal", "mars"] },
  { c: "General", q: "Pani-r rasayanik naam ki?", a: ["h2o", "h₂o"] },
  { c: "General", q: "Amader grohe jeta-r naam ki, jeta amra-r pa-r niche?", a: ["prithivi", "prithibi", "earth", "bhumi"] },
  { c: "General", q: "Ghumiye ghumiye dekhle je bhabe, tar naam ki?", a: ["shopno", "swapno", "dream"] },
  { c: "General", q: "Shorir-er shobcheye boro ongo ki?", a: ["tvak", "chamra", "skin"] },
  { c: "General", q: "Bangla-r jatiyo kobi ke?", a: ["rabindranath", "rabindranath tagore", "tagore", "rabindranath thakur"] },
  { c: "General", q: "Bangladesh-er jatiyo kobi ke?", a: ["nazrul", "kazi nazrul", "kazi nazrul islam"] },
];

// ===== Game logic =====

function normalize(s) {
  return s
    .toLowerCase()
    .replace(/[?!,'"।]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

let deck = shuffle([...riddles]);
let index = 0;
let balance = 0;
let correct = 0;
let wrong = 0;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function finish() {
  console.log("\n==== Shesh ====");
  console.log(`Thik uttor: ${correct}`);
  console.log(`Bhul uttor: ${wrong}`);
  console.log(`Mot balance: ${balance}`);
  rl.close();
}

function ask() {
  if (index >= deck.length) {
    deck = shuffle([...riddles]);
    index = 0;
    console.log("\n(Shob dhadha shesh, abar shuru hochhe!)");
  }

  const riddle = deck[index];
  console.log(`\n[${riddle.c}] ${riddle.q}`);

  rl.question("Tomar uttor (bondho korte 'exit' likho): ", (input) => {
    const answer = input.trim();

    if (answer.toLowerCase() === "exit") {
      return finish();
    }

    if (answer === "") {
      console.log("Kichu ekta likho!");
      return ask();
    }

    const isCorrect = riddle.a.some((x) => normalize(x) === normalize(answer));

    if (isCorrect) {
      balance += 10;
      correct++;
      console.log(`✅ Shothik uttor! +10 balance. Ekhon balance: ${balance}`);
      index++;
    } else {
      wrong++;
      console.log("⚠️  Warning! Bhul uttor. Abar cheshta koro.");
    }

    ask();
  });
}

console.log("🎯 Dhadha Game shuru!");
console.log("Thik uttor dile +10 balance, bhul uttor dile warning.");
ask();
