# Bowie 80 Karaoke

Dues pàgines:

- **stage.html**: la pantalla gran. S'obre a l'ordinador connectat al projector, a pantalla completa (Chrome). Els vídeos es carreguen des del panell de control (tecla **C** o el botó ≡ de la cantonada) i no surten mai de l'ordinador.
- **index.html**: la web dels mòbils. La gent hi entra amb el QR que surt a la pantalla gran o amb l'enllaç que passis pel WhatsApp.

## Tecles a la pantalla gran

- **Espai**: Sing (comença la cançó del que surt a la pantalla)
- **→**: saltar el cantant (desapareix de la cua). Durant una cançó, → la talla.
- **C**: obre o tanca el panell de control
- Al rànquing final: **espai** per revelar el següent (del 5è a l'1r), **←** per tornar enrere, **Esc** per sortir.

## Panell de control (tecla C)

- Carregar la carpeta de vídeos (el nom de cada fitxer s'aparella sol amb la cançó).
- Afegir algú a la cua des de l'ordinador: funciona encara que caigui la wifi.
- Veure la cua i treure'n gent, i les cançons ja cantades amb el nombre de vots (els punts són secrets).
- **Finish & reveal top 5**: dos clics per confirmar.
- **Clear all party data**: per esborrar les proves abans de la festa (també amb dos clics).

## Regles que ja hi són (es canvien a config.js)

- Entre dues cançons de la mateixa persona hi ha com a mínim **3 cançons d'altres persones**. Si hi ha massa poca gent, la regla s'afluixa perquè no s'encalli.
- Cada persona pot tenir com a màxim **2 cançons** esperant.
- Votació de l'1 al 10, secreta. Es pot votar des que comença la cançó fins que el següent prem Sing. El cantant no es pot votar a ell mateix.
- Ranking: nota mitjana de cada actuació, amb un mínim de **5 vots**. Cada persona surt un sol cop, amb la seva millor actuació. Si hi ha empat i algú ha cantat més d'una vegada, desempata la mitjana de totes les seves cançons. Si l'empat es manté, la pantalla avisa: «sing-off or draw».

## Si cau la wifi

La pantalla gran guarda tot l'estat al mateix ordinador i la festa continua: Sing, saltar i afegir gent des del panell funcionen igual. Quan torna la connexió, els mòbils es posen al dia i les peticions i els vots que estaven pendents s'envien sols.

## La carpeta de cançons (karaoke)

L'app llegeix l'estructura de carpetes. Al panell de control (tecla **C**) tria **Load video folder** i selecciona la carpeta `karaoke` sencera.

- **Any i disc**: surten del nom de cada subcarpeta (`1977 Heroes`, `1983 let_s dance`, `1995 outside`…). Si una carpeta només té l'any (`1966`) o no en té (`Films _ Other`), l'any i el disc surten de la fitxa de cada cançó.
- **Criteri de carpetes**: una carpeta per disc o per single, sempre `ANY Títol` (`1981 Under Pressure`, `1986 Labyrinth`), encara que només hi hagi una cançó. Un single a la seva carpeta surt com a «Single» (o «Single (with Queen)»…).
- **Portada**: a cada carpeta, `00 Títol.png` (PNG transparent amb funda i disc).
- **Imatge del LP**: posa un PNG amb transparència dins la carpeta del disc. Si n'hi ha més d'un, s'agafa el que comença per `00`. Si una cançó necessita la seva pròpia portada (singles, bandes sonores), posa-li un PNG amb el nom de la cançó (per exemple `Under Pressure.png`) a la mateixa carpeta.
- **Títol**: es neteja sol del nom del fitxer, encara que porti coses com «- David Bowie (KARAOKE) - MrEntertainerKaraoke (720p, h264)» o «_» en lloc d'apòstrofs.
- **Anècdotes**: n'hi ha per a totes les cançons que hi ha ara. Una cançó nova que no reconegui surt igualment, però sense anècdota.
- **Duplicats**: si un fitxer és idèntic a un altre, se n'agafa un. Si són dues versions diferents de la mateixa cançó, la segona surt com a «alt. version».
- Els mòbils només veuen les cançons que hi ha a la carpeta, ordenades per any i disc.

Cada vegada que afegeixis portades o cançons, torna a carregar la carpeta i ja està.

## Posar-ho en marxa (uns 15 minuts, una sola vegada)

### 1. Firebase (gratis, és el que connecta els mòbils amb l'ordinador)

1. Ves a console.firebase.google.com i crea un projecte (per exemple `bowie80`). Analytics no cal.
2. Al menú **Build → Realtime Database → Create database**. Ubicació: Europe (Belgium). Tria **Start in test mode**.
3. A la pestanya **Rules**, enganxa això i prem Publish:

```json
{ "rules": { "parties": { "$party": { ".read": true, ".write": true } } } }
```

4. Ves a **Project settings (roda dentada) → Your apps → Web (</>)**, registra una app i copia l'objecte `firebaseConfig`.
5. Enganxa'l a `config.js`, dins `firebase:{...}`. És imprescindible que hi hagi el camp `databaseURL`.

Amb el pla gratuït (Spark) en tens de sobres. Després de la festa, prem **Clear all party data** o esborra el projecte, i les fotos de la gent desapareixen.

### 2. Publicar a GitHub Pages

1. Crea un repositori nou al teu compte (per exemple `bowie80`) i puja-hi tota la carpeta.
2. A **Settings → Pages**, tria la branca `main` i la carpeta arrel.
3. L'adreça serà semblant a `https://pereminsk.github.io/bowie80/`. Posa-la a `joinUrl` dins `config.js`; és la que surt al QR.
4. Pantalla gran: `…/bowie80/stage.html`. Mòbils: `…/bowie80/`

### 3. Assaig general

Obre stage.html a l'ordinador i entra amb dos o tres mòbils. Apunteu-vos, demaneu cançons, voteu i, quan acabeu, esborreu les dades.

## Provar-ho sense Firebase

Si `apiKey` està buit, l'app funciona en mode de prova local: la pantalla gran i els «mòbils» són pestanyes del mateix navegador.

```
cd bowie80
python3 -m http.server 8000
```

Després obre `http://localhost:8000/stage.html` i diverses pestanyes de `http://localhost:8000/index.html?as=ana`, `?as=joan`… (cada `as=` és una persona diferent).


## Extres "In memoriam" (fora de concurs)
- Carpeta **`RIP`** (sense any) amb vídeos anomenats **`Artista - Títol.mp4`**, p. ex. `Whitney Houston - I Wanna Dance with Somebody.mp4`.
- Portada de cada cançó: una imatge amb el títol de la cançó (`I Wanna Dance with Somebody.png`); si no n'hi ha, `00 RIP.png`.
- Cada extra s'amaga fins que algú canta (encara que s'aturi abans) la cançó de Bowie que el desbloqueja:
  - African Night Flight → Extremoduro, Jesucristo García
  - The Width of a Circle → Extremoduro, So payaso
  - Wild Is the Wind → Extremoduro, Ama, ama, ama y ensancha el alma
  - Station to Station → Bonnie Tyler, Total Eclipse of the Heart
  - Boys Keep Swinging → Dolly Parton, 9 to 5
  - Underground → Whitney Houston, I Wanna Dance with Somebody
  - Aladdin Sane → Tim Curry, Sweet Transvestite
  - Lazarus → Prince, Purple Rain
  - Queen Bitch → Lou Reed, Walk on the Wild Side
  - Loving the Alien → Tina Turner, The Best
- Si d'un artista amb una sola cançó hi poses una altra (p. ex. `Prince - Kiss.mp4`), es desbloqueja igual; només canvia el títol.
- En desbloquejar-se surt a la pantalla gran la portada, un cadenat que s'obre i el vincle amb Bowie (es tanca sol o amb un clic/Esc).
- Primer només el pot demanar qui l'ha desbloquejat; quan l'ha cantat (o passats 30 minuts) queda obert per a tothom. Des del panell de control (C) també es pot obrir a mà.
- No s'hi vota i no compten per al ranking. Les correspondències i els textos són a `shared.js` (EXTRA_SONGS).
