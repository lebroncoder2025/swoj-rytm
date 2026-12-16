const designs = [
 ['Wstęga','Kaligraficzny gest','Jedna wstęga skręca się w powietrzu, zostawiając za sobą szeroką pętlę.','Cormorant Garamond Italic','#612033','#f4e3df','#ab7957'],
 ['Obrót','Minimalizm','Dwie otwarte orbity zatrzymują kolejne fazy obrotu. Przerwa między nimi daje oku chwilę odpoczynku.','DM Sans','#163e36','#e6eee6','#859e87'],
 ['W locie','Rysunek gestem','Jedno szerokie pociągnięcie wyznacza ramiona, drugie prowadzi wzrok wzdłuż wyciągniętej nogi.','Cormorant Garamond','#542342','#f5e1cc','#c87353'],
 ['Na raz','Dynamiczny znak','Trzy skośne płaszczyzny składają się w jeden zdecydowany ruch do przodu.','Arial Black Italic','#201e23','#ff7750','#fff3df'],
 ['Rozkwit','Delikatny emblemat','Pięć pętli kreśli na parkiecie rozetę. Z bliska widać, jak w środku przecinają się ścieżki tancerzy.','Cormorant Garamond','#372e4b','#f2eaf5','#ba9459'],
 ['Synkopa','Abstrakcyjny rytm','Przesunięte względem siebie fale przypominają zapis muzyki. Najwyższy akcent wypada tuż przed środkiem.','DM Sans','#192e63','#dce6ff','#7294dc'],
 ['Blisko','Dwie sylwetki','Dwa profile pochylają się ku sobie. Wąski prześwit między nimi prowadzi wzrok w dół, aż do wspólnego kroku.','Cormorant Garamond Italic','#542033','#f8e6d9','#c89779'],
 ['W objęciu','Wspólny środek','Dwa otwarte łuki otulają parę. Wystarczą dwa punkty, żeby pokazać, jak blisko siebie są tancerze.','Cormorant Garamond','#153b39','#e1e9d8','#a19568'],
 ['Między nami','Kontur pary','Dwie twarze zwrócone ku sobie wyłaniają się z jednej cienkiej linii. Znak zachowuje ciszę tuż przed pierwszym krokiem.','DM Sans','#422519','#f6dfbd','#c37550'],
 ['Prowadzenie','Gra linii','Jedna linia zmienia kierunek, druga odpowiada z lekkim opóźnieniem. Obie docierają do tego samego punktu.','DM Sans','#132b46','#cbdedc','#6a8987'],
 ['Kołysanie','Miękka geometria','Dwie zaokrąglone formy przechylają się ku sobie. Ich ciężar przenosi się płynnie z jednej strony na drugą.','Cormorant Garamond','#491d49','#f8d7df','#c97595'],
 ['Pauza','Cisza w ruchu','Dwie smukłe formy zatrzymują się tuż obok siebie. To ten moment w kizombie, gdy para stoi, a muzyka wciąż płynie.','DM Sans','#29241f','#f4f0e7','#cfb392'],
 ['Nocny parkiet','Pieczęć','Półksiężyc nad linią horyzontu i odbicie świateł przypominają ostatni taniec wieczoru.','Cormorant Garamond','#152344','#f2d59b','#667493'],
 ['Wspólny puls','Splot','Dwie pętle splatają się pośrodku jak dłonie. Rytm jednej osoby przechodzi płynnie w ruch drugiej.','DM Sans','#263829','#e3e5b7','#8d9f69'],
 ['Na cztery','Rytm bachaty','Trzy pełne kroki i lekki akcent na cztery. Po drugiej stronie układ wraca jak lustrzane odbicie.','DM Sans','#381c36','#ffc7a6','#ec745c'],
 ['Struny','Gitarowy motyw','Sześć strun rozchodzi się wachlarzem i znów zbiega w jednym punkcie. Ich drganie przywołuje melodię bachaty.','Cormorant Garamond Italic','#65261b','#ffdfab','#dd9258'],
 ['Iskra','Ekspresyjny gest','Szeroki łuk prowadzi ku gwieździe jak obrót zakończony wyraźnym akcentem.','DM Sans','#391877','#f6c6ed','#bd7dda'],
 ['Po zachodzie','Plakat w stylu retro','Słońce schodzi za falującą linię. Znak przenosi na letni parkiet, na którym pierwsze takty bachaty słychać jeszcze przed zmrokiem.','Cormorant Garamond','#742137','#ffd593','#e27255']
];
const category=i=>i<6?'Uniwersalne':i<14?'Kizomba':'Bachata';
