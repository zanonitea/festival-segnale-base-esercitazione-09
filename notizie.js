const urlNotizieCSV = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRU9UFfmFMZWybKdjntLppuPNgUv1JVqWtZyMIUL627vqrYiydyFXCZUa2kbJfWbp0sD94vVL3Xeasw/pub?gid=2045933232&single=true&output=csv';

const elencoNotizie = document.getElementById('elenco-notizie');
const messaggioNotizie = document.getElementById('messaggio-notizie');

function dataNotiziaInItaliano(testoData) {
  const data = new Date(testoData);

  if (Number.isNaN(data.getTime())) {
    return testoData;
  }

  return data.toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
}

function caricaNotizie() {
  Papa.parse(urlNotizieCSV, {
    download: true,
    header: true,
    skipEmptyLines: 'greedy',

    complete: function (risultato) {
      const notizie = risultato.data
        .filter(notizia => notizia.titolo && notizia.link)
        .slice(0, 5);

      if (notizie.length === 0) {
        messaggioNotizie.textContent = 'Le notizie non sono disponibili in questo momento.';
        return;
      }

      messaggioNotizie.textContent = '';

      for (const notizia of notizie) {
        const articolo = document.createElement('article');
        articolo.className = 'news-item';

        const data = document.createElement('p');
        data.className = 'event-meta';
        data.textContent = dataNotiziaInItaliano(notizia.data || '');

        const titolo = document.createElement('a');
        titolo.href = notizia.link;
        titolo.textContent = notizia.titolo;
        titolo.target = '_blank';
        titolo.rel = 'noopener noreferrer';

        articolo.append(data, titolo);
        elencoNotizie.appendChild(articolo);
      }
    },

    error: function (errore) {
      messaggioNotizie.textContent = 'Le notizie non sono disponibili in questo momento.';
      console.error(errore);
    }
  });
}

caricaNotizie();
