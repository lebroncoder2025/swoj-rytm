# Swój rytm

[Otwórz prezent](https://lebroncoder2025.github.io/swoj-rytm/) · [Kartki do druku](output/pdf) · [16 nowych znaków](output/nowe.jpg) · [Wszystkie 34 znaki](output/inspiracje.jpg) · [Plansze z inspiracjami](output/logo) · [Kody QR](qr)

[Świąteczny zestaw 6 PDF do druku](output/swieta.zip) · [Odwroty z życzeniami i QR](output/swieta-tyl.jpg)

![Kartki taneczne 05–10](output/swieta.jpg)

![Porównanie awersów i rewersów](output/kartki.jpg)

## Druk

Wybierz jeden dwustronicowy PDF z katalogu `output/pdf`. Strona 1 to front, strona 2 to tył. Druk dwustronny 1:1, obrót po długiej krawędzi. A6 pionowo, 105 × 148 mm po cięciu, spad 3 mm na każdej krawędzi, strona 111 × 154 mm. Koperta C6. PDF zawiera wektory w DeviceCMYK, osadzone podzbiory fontów, TrimBox i BleedBox. Podglądy PNG w katalogu output są w RGB, 300 dpi ze spadem. Zbiorczy JPG służy wyłącznie do porównania.

| Wariant | Papier i wykończenie |
|---|---|
| 01 Złoto | Kreda matowa 350 g/m², folia soft touch na froncie. Złoty odcień jest symulowany w CMYK. Metaliczna folia na rozecie wymaga osobnej matrycy. |
| 02 Ruch | Kreda jedwabista 350 g/m², opcjonalny lakier wybiórczy na sylwetce po przygotowaniu maski w drukarni. |
| 03 Pauza | Gładki karton niepowlekany 320 g/m², bez folii. |
| 04 Wstążka | Biały karton satynowany 350 g/m², matowe wykończenie. |
| 05 Bombka | Kreda matowa 350 g/m², front soft touch. Złoto w CMYK. |
| 06 Kula | Biały karton satynowany 350 g/m², bez folii. |
| 07 Wianek | Biały gładki karton niepowlekany 320 g/m². |
| 08 Gitara | Kreda jedwabista 350 g/m², matowe wykończenie. |
| 09 Zmierzch | Kreda matowa 350 g/m², front soft touch. |
| 10 Winyl | Biały karton satynowany 320 g/m². |

Uzgodnij z drukarnią profil barwny dla wybranego papieru. PDF nie zawiera profilu ICC ani masek uszlachetnień. Zostaw kod bez lakieru i folii. Sprawdź telefonem odbitkę próbną przed zamówieniem nakładu.

## Edycja strony

Otwórz index.html w przeglądarce lub uruchom `python -m http.server 8000` i przejdź pod http://localhost:8000/. Strona jest statyczna. Galeria wymaga JavaScriptu. Ulubione trafiają do localStorage danej przeglądarki. Serduszka pozwalają zestawić wybrane znaki w prywatnej galerii. Strona służy wyłącznie do prezentacji inspiracji.

- W config.js edytuj tablicę designs. Kolejność pól to tytuł, styl, opis, typografia, ciemny kolor, jasny kolor i akcent. Funkcja category przypisuje projekty do filtrów.
- W index.html edytuj teksty i metadane. W style.css zmienisz kolory i układ. W assets są zdjęcie wygenerowane na potrzeby projektu, podgląd udostępniania, kokarda SVG oraz lokalne fonty Cormorant Garamond i DM Sans z licencjami OFL.
- W assets/marks.js znajdziesz 34 wektorowe znaki opracowane ze szkiców wygenerowanych w ImageGen. Kolejność odpowiada tablicy designs w config.js. Projekty 01–07 dotyczą kizomby, 08–13 bachaty, a 14–18 pokazują instruktorkę solo. Pozycje 19–30 to nowe znaki kizomby, a 31–34 bachaty. Nowe pozycje są wyświetlane najpierw, zgodnie z newOrder. Numeracja plików od 01 odpowiada kolejności w designs. [Znaki SVG](output/svg) mają przezroczyste tło. Są to inspiracje do dalszego uproszczenia i dopracowania.
- Kody QR i kartki 01–04 powstają z cards.py, a kartki 05–10 z winter.py i plików w output/svg. W Pythonie zainstaluj zależności poleceniem `python -m pip install reportlab pymupdf qrcode pillow zxing-cpp "fonttools[woff]"`, potem uruchom `python cards.py` oraz `python winter.py` w katalogu projektu. Skrypty nadpiszą wynikowe kartki i kody, sprawdzą format oraz odczyt QR z renderów PDF. Po zmianach odśwież również archiwum swieta.zip z PDF-ami 05–10.

## GitHub Pages

W Settings → Pages wybierz Deploy from a branch, main i /(root). Zmiany po wypchnięciu do main publikują się automatycznie. Plik .nojekyll pozwala serwować pliki bez przetwarzania. Nie potrzeba własnego workflow ani instalacji Pythona na serwerze.

Zmiana konta, nazwy repozytorium lub domeny może unieważnić wydruk. W takim przypadku uaktualnij adres w cards.py, README i metadanych index.html, wygeneruj materiały ponownie i sprawdź stronę przed drukiem.