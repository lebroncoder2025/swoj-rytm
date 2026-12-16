const designs = [
["Jeden krok", "Sylwetka pary", "Spójrz na nogi tancerzy. Ich kroki przecinają się, a góra ciała pozostaje spokojna. Kilka jasnych cięć wystarcza, żeby rozdzielić dwie sylwetki.", "Cormorant Garamond Italic", "#542033", "#f8e6d9", "#c89779"],
["Blisko", "Portret w kole", "Przymknięte oczy, dłoń na ramieniu i czoła niemal stykające się w tańcu. Okrąg domyka tę chwilę w małym znaku na zdjęcie profilowe.", "Cormorant Garamond", "#153b39", "#e1e9d8", "#a19568"],
["Krok za krokiem", "Detal stóp", "Widać tylko fragment spódnicy, obcasy i buty partnera. To, jak blisko mijają się stopy, opowiada o precyzji, której uczysz na zajęciach.", "DM Sans", "#422519", "#f6dfbd", "#c37550"],
["Zasłuchana", "Objęcie", "Ponad ramieniem partnera widać twarz tancerki z zamkniętymi oczami. Długie linie przedramion podkreślają spokój tej chwili.", "DM Sans", "#132b46", "#cbdedc", "#6a8987"],
["W jedną stronę", "Krok w bok", "Wyciągnięta noga tancerki i zgięte kolano partnera pokazują przeniesienie ciężaru. Splecione dłonie pozostają w miejscu.", "Cormorant Garamond", "#491d49", "#f8d7df", "#c97595"],
["W objęciu", "Kontur ramion", "Dwa ramiona otaczają parę miękkim łukiem. Prześwit na plecach partnera sprawia, że nawet mały znak ma wyraźny kontur.", "DM Sans", "#29241f", "#f4f0e7", "#cfb392"],
["Razem", "Spacer w parze", "Złączone dłonie prowadzą wzrok w dół, do niewielkiego kroku partnera. Na pierwszym planie jest tancerka.", "Cormorant Garamond", "#152344", "#f2d59b", "#667493"],
["Pod ręką", "Obrót w parze", "Uniesione dłonie tworzą łuk nad głową tancerki. Włosy i wirująca spódnica pokazują kierunek obrotu.", "DM Sans", "#263829", "#e3e5b7", "#8d9f69"],
["Splot", "Zwinięcie w parze", "Dłonie spotykają się nad głowami. Ramiona zamykają oboje tancerzy w jednej zwartej formie.", "DM Sans", "#381c36", "#ffc7a6", "#ec745c"],
["Wychylenie", "Linia po skosie", "Od obcasów aż po wyciągniętą dłoń biegnie długa przekątna. Pionowa sylwetka partnera równoważy ten gest.", "Cormorant Garamond Italic", "#65261b", "#ffdfab", "#dd9258"],
["Na cztery", "Akcent w parze", "Tancerze unoszą kolana jednocześnie. Pomiędzy nimi zostaje wolna przestrzeń, a rytm widać w lustrzanym układzie nóg.", "DM Sans", "#391877", "#f6c6ed", "#bd7dda"],
["W cieniu", "Taniec w jednej linii", "Tancerka stoi przed partnerem. Jej uniesiona ręka wydłuża wspólny kontur i prowadzi wzrok ku górze.", "Cormorant Garamond", "#742137", "#ffd593", "#e27255"],
["Na odległość", "Otwarta pozycja", "Para rozchodzi się na długość ramion. W środku zostają złączone dłonie, od których zacznie się kolejna figura.", "Cormorant Garamond Italic", "#612033", "#f4e3df", "#ab7957"],
["Wir", "Obrót solo", "Spódnica kreśli szeroką falę, a głowa już obraca się w kierunku kolejnego kroku. W centrum znaku jest sama instruktorka.", "DM Sans", "#163e36", "#e6eee6", "#859e87"],
["Akcent", "Praca bioder", "Mocno postawione stopy, dłoń na biodrze i łuk nad głową zatrzymują pozę na jeden takt.", "Cormorant Garamond", "#542342", "#f5e1cc", "#c87353"],
["Fala", "Praca ramion", "Dłonie prowadzą ruch wokół głowy. Łuk ramion powtarza się niżej w linii talii.", "Arial Black Italic", "#201e23", "#ff7750", "#fff3df"],
["Swoboda", "Krok z rozmachem", "Włosy i szerokie nogawki podążają za ruchem tancerki. Duży krok i otwarta klatka piersiowa nadają sylwetce lekkość.", "Cormorant Garamond", "#372e4b", "#f2eaf5", "#ba9459"],
["Finał", "Poza końcowa", "Skrzyżowane nogi i ramię wyciągnięte wysoko po skosie. Tak mógłby wyglądać ostatni akcent Twojej choreografii.", "DM Sans", "#192e63", "#dce6ff", "#7294dc"]
];
const category=i=>i<7?'Kizomba':i<13?'Bachata':'Solo';
