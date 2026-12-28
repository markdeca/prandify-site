// Dati del titolare mostrati nel sito e nella pagina privacy, in tutte le lingue.
// Quando cambiano (per esempio con la nuova azienda) si modificano solo qui.
// Lasciare "" quello che manca: finché il nome è vuoto resta "lo sviluppatore di Prandify".
// Se cambia l'email, aggiornarla anche nell'app: lib/screens/settings/about_screen.dart.
const TITOLARE = {
  nome: "Marco De Carne",       // nome e cognome, oppure ragione sociale
  indirizzo: "",  // indirizzo o sede
  altro: "",      // PEC o partita IVA
  email: "hello@prandify.com",
};

document.addEventListener('DOMContentLoaded', () => {
  if (TITOLARE.nome) {
    const testo = [TITOLARE.nome, TITOLARE.indirizzo, TITOLARE.altro].filter(Boolean).join(', ');
    document.querySelectorAll('[data-titolare]').forEach(e => { e.textContent = testo; });
  }
  if (TITOLARE.email) {
    document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
      a.href = 'mailto:' + TITOLARE.email;
      a.textContent = TITOLARE.email;
    });
  }
});
