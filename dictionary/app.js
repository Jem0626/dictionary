const balbalWords = {
  "adic":"sobrang hilig sa isang bagay",
  "amp":"energetic o excited",
  "angas":"may dating o lakas ng appeal",
  "astig":"cool o magaling",
  "aminin":"umamin sa nararamdaman",
  "bae":"mahal o baby",
  "barda":"friendly na away o laro",
  "bagsak":"bagsak sa exam o grade",
  "basag":"pagod o nauubos ang enerhiya",
  "bet":"gusto",
  "beshy":"kaibigan",
  "cap":"kasinungalingan",
  "cheatday":"day off sa diet o routine",
  "charot":"biro lamang",
  "chill":"relax o calm lang",
  "chika":"usapan o kwento",
  "clout":"kasikatan",
  "cringe":"nakakahiya panoorin",
  "dedma":"walang pakialam o ignore",
  "delulu":"delusional o feeling lang",
  "ekis":"mali o hindi pwede",
  "eme":"kahit ano lang",
  "epal":"mahilig makisawsaw",
  "era":"yugto ng buhay",
  "fomo":"takot maiwan",
  "feelingera":"pagka-feeling",
  "flex":"ipagyabang",
  "fire":"astig o maganda",
  "fyp":"for you page",
  "gg":"talo o tapos na",
  "glowup":"pagbuti ng itsura o buhay",
  "goals":"pangarap o inspirasyon",
  "gora":"tara na",
  "ghosting":"biglang nawala o hindi nagparamdam",
  "hayp":"pag-init ng ulo o inis",
  "hugot":"emotional line",
  "inlab":"in love o nahuhulog",
  "isnab":"ignore ng kaibigan",
  "iykyk":"kung alam mo, alam mo",
  "jampacked":"siksikan o crowded",
  "jeje":"baduy na style o chat",
  "jowa":"kasintahan o boyfriend/girlfriend",
  "keri":"kaya o pwede",
  "kebs":"okay lang o fine",
  "kilig":"romantic feeling",
  "ksp":"pa-kakaaliw sa atensyon",
  "laftrip":"tawang-tawa",
  "lit":"masaya o lively",
  "lodi":"idol na binaliktad",
  "lss":"paulit-ulit sa isip",
  "luma":"hindi uso o luma na",
  "main character":"feeling bida sa buhay",
  "malala":"grabe o sobrang",
  "mars":"kaibigang babae",
  "mid":"sakto lang, hindi special",
  "mood":"relate",
  "mukbang":"eating show",
  "netflixandchill":"date o relax kasama",
  "nocap":"totoo",
  "nosebleed":"hirap umintindi",
  "npc":"walang ambag o extra lang",
  "okray":"di gaanong maganda ngunit okay",
  "omsim":"totoo o totoo lang",
  "paasa":"walang plano pero nagpaasa",
  "pabebe":"arte o cute acting",
  "petiks":"relax lang, chill",
  "pickme":"pa-bida o gusto mapansin",
  "periodt":"tapos na ang usapan",
  "plot twist":"biglang pagbabago sa kwento",
  "q_and_a":"tanungan o discussion",
  "rampa":"lakad confident",
  "rant":"reklamo lang",
  "realtalk":"diretsahang usapan",
  "resbak":"magbalik ng ganti sa laro o laro lang",
  "salty":"inis o medyo bitter",
  "ship":"ipag-partner ang dalawang tao",
  "shipper":"tagasuporta ng loveteam",
  "side character":"hindi sentro ng kwento",
  "savage":"prangka pero hindi bastos",
  "sheesh":"gulat o hanga",
  "slay":"sobrang galing o ang ganda",
  "soft launch":"patagong pagpapakita",
  "toinks":"gulat o surpresa",
  "tol":"kaibigang lalaki",
  "thirsty":"attention seeker pero hindi bastos",
  "unbothered":"walang pake sa nangyari",
  "uwian":"time to go home",
  "vibes":"pakiramdam o aura",
  "vlog":"video blog",
  "walwal":"inuman o party",
  "waley":"wala o walang kwenta",
  "wagas":"todo effort",
  "werpa":"power na binaliktad",
  "wfh":"work from home",
  "xdeal":"palit serbisyo o idea",
  "xoxo":"kisses o hug",
  "yabang":"may confidence",
  "yolo":"enjoy life",
  "yakap":"hug o embrace",
  "zoomies":"sobrang energy o excited",
  "zombie":"pagod na pagod"
};

const searchInput = document.getElementById("searchInput");
const resultDiv = document.getElementById("result");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();

  if (!query) {
    resultDiv.innerHTML = `<span class="hint">📖 I-type ang salita para makita ang kahulugan</span>`;
    return;
  }

  const results = Object.keys(balbalWords).filter(word => word.includes(query));

  if (results.length > 0) {
    resultDiv.innerHTML = results.map(word => {
      // Highlight matching letters
      const regex = new RegExp(`(${query})`, 'gi');
      const highlightedWord = word.replace(regex, `<span class="highlight">$1</span>`);

      return `
        <div class="result-card">
          <h2>${highlightedWord}</h2>
          <p>${balbalWords[word]}</p>
        </div>
      `;
    }).join('');
  } else {
    resultDiv.innerHTML = `<div class="result-card">
      <h2>❌ Hindi makita</h2>
      <p>Walang kahulugan na nakita para sa salitang ito.</p>
    </div>`;
  }
});

