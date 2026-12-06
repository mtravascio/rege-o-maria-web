# Rege O Maria — sito

Sito statico di **Rege O Maria**: la consacrazione a Gesù per Maria secondo San Luigi Maria
Grignion di Montfort, in 33 lezioni con video, testo, preghiere e quiz.

- Italiano: 33 lezioni, testi completi, catechesi audio, quiz, PDF
- English / Español / Français / Português: video delle edizioni dell'Istituto, sottotitoli
- Il libro «Mese di preparazione» con il suo indice
- Contatti: `consacrazione@regeomaria.net`

Servito da GitHub Pages su **https://regeomaria.net** (dominio personalizzato, `CNAME`).

## Come è fatto

Sito statico generato: HTML, CSS, immagini, PDF e audio. Nessun backend, nessun database,
nessun cookie, nessun tracciamento. I video non sono ospitati qui: sono incorporati da YouTube.

```
index.html            home
percorso/             33 lezioni (una cartella per lezione)
libro/                il libro con l'indice navigabile
contatti/             scrivere a un sacerdote (mailto precompilato)
preghiere/ materiali/ app/
en/ es/ fr/ pt/       stesse pagine nelle altre lingue
assets/               css, js, immagini, pdf, audio
```

## Contenuti

Testi, video, audio e PDF: Istituto del Verbo Incarnato. Serie in spagnolo e inglese:
Voz Católica. Canale francese: Consecration à la Vierge Marie.

## Pubblicare una modifica

Il sito non si modifica a mano qui: si rigenera dai sorgenti del progetto (`build.py`,
`lingue.py`, `libro.py`, `contatti.py`) e si pubblica con `publish.sh`, che ricostruisce,
sincronizza questa cartella e fa commit + push. GitHub Pages ricostruisce in un minuto.
