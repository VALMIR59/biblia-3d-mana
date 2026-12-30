
var verses = [
  ["O Senhor é o meu pastor; nada me faltará.", "Salmo 23:1"],
  ["Aquietai-vos e sabei que eu sou Deus.", "Salmo 46:10"],
  ["Tudo posso naquele que me fortalece.", "Filipenses 4:13"],
  ["Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.", "João 3:16"],
  ["Confia no Senhor de todo o teu coração e não te apoies no teu próprio entendimento.", "Provérbios 3:5"],
  ["Mas os que esperam no Senhor renovarão as suas forças; subirão com asas como águias; correrão, e não se cansarão; caminharão, e não se fatigarão.", "Isaías 40:31"],
  ["Sê forte e corajoso; não temas, nem te espantes, porque o Senhor, teu Deus, é contigo por onde quer que andares.", "Josué 1:9"],
  ["Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.", "Mateus 11:28"],
  ["Eu sou o caminho, e a verdade, e a vida. Ninguém vem ao Pai, senão por mim.", "João 14:6"],
  ["Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus, daqueles que são chamados segundo o seu propósito.", "Romanos 8:28"],
  ["As misericórdias do Senhor não têm fim; renovam-se cada manhã. Grande é a tua fidelidade.", "Lamentações 3:22-23"],
  ["Entrega o teu caminho ao Senhor; confia nele, e ele tudo fará.", "Salmo 37:5"],
  ["Consagra ao Senhor as tuas obras, e os teus desígnios serão estabelecidos.", "Provérbios 16:3"],
  ["Provai e vede que o Senhor é bom; bem-aventurado o homem que nele confia.", "Salmo 34:8"],
  ["Lâmpada para os meus pés é a tua palavra, e luz para o meu caminho.", "Salmo 119:105"],
  ["Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te esforço, e te ajudo, e te sustento com a destra da minha justiça.", "Isaías 41:10"],
  ["Elevo os meus olhos para os montes; de onde me vem o socorro? O meu socorro vem do Senhor, que fez o céu e a terra.", "Salmo 121:1-2"],
  ["Ora, a fé é a certeza de coisas que se esperam, a convicção de fatos que não se veem.", "Hebreus 11:1"],
  ["Toda a Escritura é divinamente inspirada e proveitosa para ensinar, para repreender, para corrigir, para instruir em justiça.", "2 Timóteo 3:16"],
  ["Eu vim para que tenham vida, e a tenham em abundância.", "João 10:10"],
  ["Eis que vos farei chover pão do céu, e o povo sairá e colherá cada dia a porção daquele dia.", "Êxodo 16:4"],
  ["O fruto do Espírito é: amor, alegria, paz, longanimidade, benignidade, bondade, fé, mansidão, temperança.", "Gálatas 5:22"],
  ["Deixo-vos a paz, a minha paz vos dou; não se turbe o vosso coração, nem se atemorize.", "João 14:27"],
  ["O Senhor é bom, um refúgio em tempos de angústia, e conhece os que nele confiam.", "Naum 1:7"],
  ["E andará humildemente com o teu Deus: que te pede o Senhor, senão que pratiques a justiça, e ames a benignidade, e andes humildemente com o teu Deus?", "Miquéias 6:8"],
  ["Bem-aventurado o homem que não anda segundo o conselho dos ímpios, mas tem o seu prazer na lei do Senhor.", "Salmo 1:1-2"],
  ["De sorte que haja em vós o mesmo sentimento que houve também em Cristo Jesus.", "Filipenses 2:5"],
  ["Agradeço ao meu Deus sempre que me lembro de vós.", "Filipenses 1:3"],
  ["Portanto, quer comais, quer bebais, ou façais qualquer outra coisa, fazei tudo para a glória de Deus.", "1 Coríntios 10:31"],
  ["Eis que estou à porta e bato; se alguém ouvir a minha voz e abrir a porta, entrarei em sua casa e cearei com ele, e ele comigo.", "Apocalipse 3:20"]
];

var book = document.getElementById('book');
var verseText = document.getElementById('verseText');
var verseRef = document.getElementById('verseRef');
var closeBtn = document.getElementById('closeBtn');
var isOpen = false;
var lastIndex = -1;

function newVerse() {
  var i;
  do { i = Math.floor(Math.random() * verses.length); } while (verses.length > 1 && i === lastIndex);
  lastIndex = i;
  verseText.textContent = verses[i][0];
  verseRef.textContent = verses[i][1];
  var len = verses[i][0].length;
  if (window.matchMedia('(max-width: 640px)').matches) {
    verseText.style.fontSize = len <= 90 ? 'clamp(28px, 8vw, 34px)' : 'clamp(25px, 7vw, 29px)';
  } else {
    verseText.style.fontSize = len <= 90 ? '' : (len <= 140 ? '21px' : (len <= 190 ? '19px' : '17px'));
  }
  if (verseText.animate) {
    verseText.animate(
      [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0)' }],
      { duration: 550, easing: 'ease-out' }
    );
    verseRef.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 700, delay: 120, easing: 'ease-out' }
    );
  }
}

function openBook() {
  if (!isOpen) {
    // O pedido precisa acontecer diretamente no toque ou clique do usuário.
    var tela = document.documentElement;
    var pedirTelaCheia = tela.requestFullscreen || tela.webkitRequestFullscreen;
    if (!document.fullscreenElement && !document.webkitFullscreenElement && pedirTelaCheia) {
      try {
        var pedido = pedirTelaCheia.call(tela);
        if (pedido && pedido.catch) pedido.catch(function () {});
      } catch (erro) { /* Se o navegador não permitir, a Bíblia abre normalmente. */ }
    }
    isOpen = true;
    book.classList.add('open');
    closeBtn.hidden = false;
  }
  newVerse();
}

function closeBook() {
  isOpen = false;
  book.classList.remove('open');
  closeBtn.hidden = true;
}

book.addEventListener('click', openBook);
closeBtn.addEventListener('click', function (e) { e.stopPropagation(); closeBook(); });
var fecharNaPagina = document.getElementById('fecharNaPagina');
fecharNaPagina.addEventListener('click', function(e) { e.stopPropagation(); closeBook(); });
fecharNaPagina.addEventListener('keydown', function(e) { e.stopPropagation(); });
book.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openBook(); }
});

/* Foto da capa: fixa (tocar nela abre a Biblia, nao troca a foto) */

/* Marcador (fitinha): toca para marcar/desmarcar o versiculo aberto */
var ribbon = document.getElementById('ribbon');
var ribbonTag = document.getElementById('ribbonTag');
var markedVerse = null;
try {
  var savedMarker = localStorage.getItem('bibliaMarcador');
  if (savedMarker) markedVerse = JSON.parse(savedMarker);
} catch (err) {}

function updateRibbonTag() {
  if (markedVerse && markedVerse.ref) {
    ribbonTag.textContent = '🔖 ' + markedVerse.ref;
    ribbonTag.hidden = false;
  } else {
    ribbonTag.hidden = true;
  }
}

function toggleBookmark(e) {
  if (e) e.stopPropagation();
  if (!isOpen) return;
  var currentRef = verseRef.textContent;
  if (markedVerse && markedVerse.ref === currentRef) {
    markedVerse = null;
    try { localStorage.removeItem('bibliaMarcador'); } catch (err) {}
  } else {
    markedVerse = { ref: currentRef, text: verseText.textContent };
    try { localStorage.setItem('bibliaMarcador', JSON.stringify(markedVerse)); } catch (err) {}
    if (ribbonTag.animate) {
      ribbonTag.animate(
        [{ opacity: 0, transform: 'translateZ(9px) rotate(-1deg) scale(.7)' },
         { opacity: 1, transform: 'translateZ(9px) rotate(-1deg) scale(1)' }],
        { duration: 300, easing: 'ease-out' }
      );
    }
  }
  updateRibbonTag();
}

ribbon.addEventListener('click', toggleBookmark);
ribbonTag.addEventListener('click', toggleBookmark);
updateRibbonTag();

/* Versão de teste: não instala service worker. */

newVerse();
