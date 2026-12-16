# Swój rytm

[Otwórz prezent](https://lebroncoder2025.github.io/swoj-rytm/) · [Kartki do druku](output/pdf) · [Plansze z inspiracjami](output/logo) · [Kody QR](qr)

![Porównanie awersów i rewersów](output/kartki.jpg)

## Druk

Wybierz jeden dwustronicowy PDF z katalogu `output/pdf`. Strona 1 to front, strona 2 to tył. Druk dwustronny 1:1, obrót po długiej krawędzi. A6 pionowo, 105 × 148 mm po cięciu, spad 3 mm na każdej krawędzi, strona 111 × 154 mm. Koperta C6. PDF zawiera wektory w DeviceCMYK, osadzone podzbiory fontów, TrimBox i BleedBox. Podglądy PNG w katalogu output są w RGB, 300 dpi ze spadem. Zbiorczy JPG służy wyłącznie do porównania.

| Wariant | Papier i wykończenie |
|---|---|
| 01 Złoto | Kreda matowa 350 g/m², folia soft touch na froncie. Złoty odcień jest symulowany w CMYK. Metaliczna folia na rozecie wymaga osobnej matrycy. |
| 02 Ruch | Kreda jedwabista 350 g/m², opcjonalny lakier wybiórczy na sylwetce po przygotowaniu maski w drukarni. |
| 03 Pauza | Gładki karton niepowlekany 320 g/m², bez folii. |
| 04 Wstążka | Biały karton satynowany 350 g/m², matowe wykończenie. |

Uzgodnij z drukarnią profil barwny dla wybranego papieru. PDF nie zawiera profilu ICC ani masek uszlachetnień. Zostaw kod bez lakieru i folii. Sprawdź telefonem odbitkę próbną przed zamówieniem nakładu.

## Edycja strony

Otwórz index.html w przeglądarce lub uruchom `python -m http.server 8000` i przejdź pod http://localhost:8000/. Strona jest statyczna. Galeria wymaga JavaScriptu. Ulubione trafiają do localStorage danej przeglądarki. Przy braku dostępu do schowka tekst można skopiować ręcznie.

- W config.js zmień brand (roboczo Luma), contact (name, email, phone i social jako tablica obiektów z name i url) oraz designs. Kolejność pól to tytuł, styl, opis, typografia, ciemny kolor, jasny kolor i akcent. Wpisuj wyłącznie dane przeznaczone do publicznego udostępnienia. Przy pustych polach kontaktowych dostępna jest wiadomość do skopiowania. Podanie e-maila dodaje link do programu pocztowego.
- W index.html edytuj teksty i metadane. W style.css zmienisz kolory i układ. W assets są zdjęcie wygenerowane na potrzeby projektu, podgląd udostępniania, kokarda SVG oraz lokalne fonty Cormorant Garamond i DM Sans z licencjami OFL.
- W app.js tablica marks zawiera rysunki SVG, a funkcja logo składa znak z napisem. Zachowaj kolejność zgodną z designs. Po zmianie długości nazwy dopasuj wielkości liter i sprawdź układ. Sześć propozycji to szkice do rozmowy z projektantem. Plansze PNG są statycznym zapisem pierwotnych inspiracji.
- Kody QR i kartki powstają z cards.py. W Pythonie zainstaluj zależności poleceniem `python -m pip install reportlab pymupdf qrcode pillow zxing-cpp "fonttools[woff]"`, potem uruchom `python cards.py` w katalogu projektu. Skrypt nadpisze wynikowe kartki i kody, sprawdzi format oraz odczyt QR z renderów PDF.

## GitHub Pages

W Settings → Pages wybierz Deploy from a branch, main i /(root). Zmiany po wypchnięciu do main publikują się automatycznie. Plik .nojekyll pozwala serwować pliki bez przetwarzania. Nie potrzeba własnego workflow ani instalacji Pythona na serwerze.

Zmiana konta, nazwy repozytorium lub domeny może unieważnić wydruk. W takim przypadku uaktualnij adres w cards.py, README i metadanych index.html, wygeneruj materiały ponownie i sprawdź stronę przed drukiem.