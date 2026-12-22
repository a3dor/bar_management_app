# Allgemeines
- Pflichtfelder in Dialogen sind mit einem * zu markieren
- es soll eine Einstellung hinzugefügt werden, die für die angezeigte Standardeinheit (und die dann im PDF Export verwendete) zwischen ml und oz wechseln kann
- aktuell können nur Bilder über WEB-URLs hinzugefügt werden, es sollen auch lokale Bilddateien ausgewählt werden können
- wenn DropDown-Listen existieren, sollen diese dem Design und Farbschema der App angepasst werden, momentan sind sie nicht lesbar

# Zubereitungssektion
Die Zubereitungssektion soll entfernt werden. Ersetzt wird sie durch vorgefertigte Zubereitungsschritte, wie später beschrieben.

# Zutatensektion
- Zutaten sollen ein neues Pflichtfeld bekommen: Maßeinheit, bei dem zwischen "Fest" und "Flüssig" gewählt werden kann
- bei der Auswahl der Icons für eine Zutatenkategorie soll das aktuell ausgewählte Icon hervorgehoben werden
- statt "Hauptverzeichnis" soll die Hauptseite in der Navigation "Zutaten" heißen und das Icon der Sektion haben

# Drinks-Sektion
- bei der Auswahl der Icons für eine Drink-Kategorie soll das aktuell ausgewählte Icon hervorgehoben werden
- statt "Hauptverzeichnis" soll die Hauptseite in der Navigation "Drinks" heißen und das Icon der Sektion haben
- in jeder Liste (also auch in den Listen der Bar-Sektion) soll ein Drink wie folgt angezeigt werden:
  - links-oben der Name, groß und fett
  - links-unten entweder der automatisch berechnete Alkoholgehalt in % oder "alkoholfrei" (nicht 0% | alkoholfrei)
  - rechts-oben die Labels des Drinks in ihren Farben
- folgende vorgefertigte Zubereitungsschritte sollen fortan existieren (mit [...] sind Variablen gekennzeichnet, die pro Drink ausgefüllt werden müssen):
  - `ADD [Type] [Name] [Amount]`, wobei:
    - `Type` in {Zutat, Garnish},
    - `Name` die ausgewählte Zutat (ausschließlich) aus der Liste der Zutaten, die dem Drink hinzugefügt wurden und
    - `Amount`: bei Zutaten-Maßeinheit fest ein `float`, bei flüssig ein `float` in der eingestellten Flüssigkeitsmaßeinheit (ml/oz)
  - `SHAKE`
  - `STRAIN`
  - `STIR [Time]`, wobei `Time` die Zeit in Sekunden angibt

# Bar-Sektion
## Allgemein
- man soll den Namen einer Bar und ihr Icon bearbeiten können, dabei soll das aktuell ausgewählte Icon hervorgehoben werden
- bei den Dialogen zum Hinzufügen von Zutaten oder Ausrüstung zum Inventar der Bar, sollen nur die der Bar nicht zugehörigen angezeigt werden
- Gläser sollen, wie Zutaten und Ausrüstung der Bar hinzugefügt und auch als PDF Liste mit allen Details exportiert werden können, sind aber nicht ausschlaggebend für die Markierung eines Drinks als "machbar"
- die Navigation zwischen den Untersektionen Inventar und Drinks soll zu einer "Tab-Optik" geändert werden, d.h. trotzdem zentriert und gleichgroß
- das Warndreieck in den Listen der Drinks soll immer gleichfarbig, und zwar rot sein
## Exportdialog
- wenn die Drinks exportiert werden, soll statt des klassischen Single-Choice für die Auswahl der Kartenart auch eine Tab-Optik sein
- die Tick-Boxen für die Detailauswahl sollen dem Design und Farbschema der App angepasst werden
- es soll einen Switch geben, der Hoch- oder Querformat des exportierten PDFs toggled
## PDF
- das exportierte PDF soll dem Design und Farbschema der App folgen
- es soll keine Ränder haben
- es soll keine Details enthalten, die für die Karte selbst irrelevant sind (also z.B. "made with tauri" oder "bar book app" in den Titelleisten sollen unter anderem verschwinden)
- die einzelnen Einträge der Karten sollen mit abgerundeten Containern aufgelistet werden
- bei Querformat soll die Seite in 2 "Spalten" geteilt werden, die dann von links-oben nach rechts-unten aufgefüllt werden
- als Titel soll auf der ersten Seite groß, auf allen weiteren Seiten in der Kopfleiste der Name der Bar angezeigt werden

# Rework-01
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- Gläser:
  - Kapazität ist bisher ein normaler String. Hier soll nach der aktuellen Einheiten-Einstellung nur eine Zahl und die entsprechende Menge in der aktuellen Einheit stehen. Die Kapazität darf außerdem nur >= 0 sein.
- Zutaten:
  - Das Alkoholvolumen kann bisher negativ sein, es darf aber nur >= 0 sein.
  - Die Maßeinheit der Zutat soll nicht mehr über ein DropDown mit flüssig / fest passieren, sondern über einen klassischen Switch zwischen flüssig und fest.
  - Wenn man eine Zutat aktuell aus einem Unterverzeichnis des Hauptverzeichnisses in ein anderes Unterverzeichnis verschieben will (egal ob man den Umweg über das Hauptverzeichnis geht oder nicht), funktioniert das nicht. In der Drinks Sektion funktioniert die Funktionalität wie gewollt.
- Bars:
  - Die Warnung, dass ein Drink mit den aktuellen Zutaten nicht machbar ist, soll auch gut sichtbar sein (durch rote Umrahmung des Drinks), wenn nicht explizit über den Drink gehovert wird. Außerdem: Das Warndreieck soll erhalten bleiben. Wenn man über es hovert, soll ein Tooltipp auftauchen mit "Fehlende Zutaten: [...]".
- Drinks:
  - Es soll zwar möglich sein, die Kapazität des ausgewählten Glases zu überschreiten, dennoch soll eine Warnung als Tooltipp über dem Speichern-Button angezeigt werden, dass die Kapazität des Glases überschritten wird.
  - Die Maßeinheiten der Zutaten sollen weniger frei gewählt werden können. Wenn die Zutat fest ist, soll immer die Einheit Stück sein. Als Eingabe sollen dann nur gewöhnliche Brüche (also 0, 1/4, 1/3, 1/2, 2/3, 3/4, ...) >= 0 möglich sein. Bei flüssig sollen nur Angaben in der aktuell gewählten Einheit (also ml/oz) möglich sein und auch nur ganze Zahlen >= 0.
  - Das System der Zubereitungsschritte soll ebenfalls überarbeitet werden: Es soll nur noch die Schritte SHAKE, STIR, POUR, GARNISH geben. Dabei soll dann die betreffende Zutat nur noch per Name ausgewählt werden können, woraufhin dann die gesamte in der Zutatenliste angegebene Menge genommen wird. D.h. die beiden Eingabefelder: DropDown Zutat/Garnish und Mengenangabe fallen restlos weg.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# Rework-02
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- Gläser: Momentan wird die Einheit der Kapazität zwar geändert aber nicht umgerechnet. Wenn die Standardeinheit umgestellt wird, sollen alle Angaben (in der gesamten App) im richtigen Verhältnis umgerechnet werden. Rundung bei oz: 1 Nachkommastelle, bei ml: ganze Zahlen.
- Zutat:
  - Der Switch zwischen fest und flüssig ist etwas verschoben. Wenn flüssig ausgewählt ist, ist er in der Mitte, wenn fest ausgewählt ist, ist weit rechts von dem eigentlichen Switch.
  - Es darf keine Verzeichnisse / Unterverzeichnisse mit dem gleichen Namen haben. Das gilt auch bei den Drinks.
- Bar: Die Warnungsumrahmung, wenn Zutaten fehlen und der Tooltipp sollen genauso wie in der "Drinks in der Bar"-Spalte auch in der "Verfügbare Drinks"-Spalte angezeigt werden.
- Drinks: Bei den Zubereitungsschritten wird bei allen Zutaten die flüssige Einheit in Klammern dahinter zur Mengenangabe genutzt. Hier soll dieselbe Einheit, wie in der Zutatenliste verwendet werden (also Stück bei fest und ml/oz bei flüssig).
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# Rework-03
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- Bei der Konvertierung der Einheiten (zwischen ml und oz) nach der Umstellung in den Einstellungen, verliert man Genauigkeit (z.B. 10ml->0.3oz->9ml). Das soll behoben werden, indem bei der Speicherung beide Werte mit ihrem neuen Eintrag gespeichert werden und jeweils abgerufen, wenn man die Einheit wechselt.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# Rework-04
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- Wenn man eine Zutat auf "fest" stellt, hat sie keinen Alkoholgehalt mehr. D.h. man kann ihn nicht mehr einstellen, er wird nicht einberechnet bei den Drinks und er wird im Verzeichnis in der Karte der Zutat nicht mehr angezeigt. Das ist nicht äquivalent zu alkoholfrei.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# UI-Rework-01
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- Der Code soll so verändert werden, dass alle Themes gleich einfach implementiert werden können. Sie sollen aus einer JSON Datei ausgelesen werden. In dieser Datei sind dann die einzelnen Farben benannt und mit HEX codes versehen. Das Programm liest dies dann aus und überträgt es an alle Stellen. Wenn die JSON nicht existiert, soll sie erstellt werden. die beiden Themes default-dark und default-light sollen hardcoded sein und beim Start im JSON überschrieben bzw. hinzugefügt werden. Wenn Du dafür RUST schreiben muss, gib mir ebenfalls den Code und sag mir, was sonst wo implementiert werden muss.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# UI-Rework-02
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- Momentan ist das gesamte Fenster einfach nur grau. An vielen Stellen sind Farben immer noch hardcoded. Es sollen keine Farben mehr hardcoded sein, an Stellen die nicht die default themes darstellen. Alles soll vom aktuellen Theme kommen.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# UI-Rework-03
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- An der Stelle mit dem Kommentar "TODO: insert exit button" soll ein Exit Button mit der Aufschrift "Quit" bzw. "Beenden" installiert werden. Dieser soll die Anwendung beenden. Wenn Du dafür RUST schreiben muss, gib mir ebenfalls den Code und sag mir, was sonst wo implementiert werden muss.
- Die App soll Vollbildmodus erzwingen und im Vollbildmodus starten. Wenn Du dafür RUST schreiben muss, gib mir ebenfalls den Code und sag mir, was sonst wo implementiert werden muss.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# UI-Rework-04
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- Es soll nun nicht mehr der Vollbildschirm erzwungen werden, sondern ein runder Knopf mit dem normalen Fullscreen Icon unten rechts in der Ecke schweben. Mit diesem kann man den Fullscreen togglen. Wenn die App im Fenstermodus ist, soll das andere Icon angezeigt werden. Wenn Du dafür RUST schreiben muss, gib mir ebenfalls den Code und sag mir, was sonst wo implementiert werden muss.
- Die Windows Titelleiste soll im Fenstermodus anders aussehen. Sie soll das aktuell eingestellte Theme haben und etwas höher sein als normal. Wenn Du dafür RUST schreiben muss, gib mir ebenfalls den Code und sag mir, was sonst wo implementiert werden muss.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# Implementation-Calculator-01
Implementiere die Methode run_calculator. Du darfst (und sollst wenn sinnvoll) Hilfsmethoden oder structs definieren. Dein Code soll effizient sein und sich an Qualitätsstandards, wie Wartbarkeit, Lesbarkeit und Clean Code halten. Folgende Models gibt es:
```Rust
use serde::{Deserialize, Serialize};

pub(crate) struct Calculator {
  pub bar_name: String,
  pub drinks: Vec<CalculatorDrink>,
  pub buffer: f32, // decimal percentage
  pub number_of_drinkers: u16, // number of people at the event that use the bar
  pub drink_amount: u8, // do a curve/function and set the peak to this value, creates an analytic function of the share of more and less frequent drinkers via helper function mby
  pub event_duration: u8,
}
impl Calculator {
    fn new(bar_name: String, drinks: Vec<CalculatorDrink>, buffer: f32, number_of_drinkers: u16, drink_amount: u8,  event_duration: u8) -> Self {
        Self {bar_name, drinks, buffer, number_of_drinkers, drink_amount, event_duration}
    }

    pub fn run(){}
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub(crate) struct CalculatorDrink {
  pub name: String,
  pub ingredients: Vec<(f64, String)>,
  pub popularity: u8, //popularity from 0-5
}
impl CalculatorDrink {
  fn new(name: String, ingredients: Vec<(f64, String)>, popularity: u8) -> Self {
    let popularity:u8 = if popularity > 5 {5} else {popularity};
    Self {name, ingredients, popularity}
  }
}
```
Die Methode run() soll ausrechnen, wie viel von welcher Zutat insgesamt über ein Event benötigt wird. Dazu soll abgeschätzt werden, wie viel getrunken wird. Dafür haben die Drinks einen Popularitätsscore. Dieser soll angeben (0,1: wenig; 2,3: mittel; 4,5: hoch) wie beliebt ein Drink ist, also welche Drinks tendenziell häufiger getrunken werden. Aus der Anzahl der Personen, dem DrinkAmount (Funktionsweise sh. Kommentar im Code) und der EventDuration soll die Anzahl der gesamten Drinks über das Event hinweg berechnet werden. Anteilig daran werden dann die Drinks auf Basis ihrer Popularität verteilt. Am Schluss soll Jedem Ingredient (String) eine Gesamtmenge in Litern zugewiesen werden. Wenn der Buffer des Calculators >0 ist, soll auf die Berechnung am Ende noch ein Puffer um diese Prozentzahl (in Dezimalen) aufgeschlagen werden. Die Popularity der Drinks soll einer Hilfsfunktion match_drink_popularity(popularity: u8) von den Scores in eine sinnvolle Größe gematcht werden.

Wenn Du Verbesserungen hast, die die Kalkulation realistischer und genauer machen würden, also z.B. den Alkoholgehalt mit einzubeziehen, um die Anzahl der gesamten Drinks anzupassen, weil ein Drink mit viel Alkohol weniger getrunken werden kann, kannst Du sie gerne mit einbauen, wenn sie einen tatsächlich relevanten Teil zur Genauigkeit beitragen. Die oben beschriebenen Vorgaben sind ein grobes Framework aber keinesfalls fest, solange deine Implementierung präziser und besser ist.

Gib eine vollständige Implementierung und Erklärung der Funktion run() mit deinen Verbesserungen und aller anderen benötigten Code Abschnitte an.

# Calculator-UI-01
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
Der Calculator aus calculator.rs soll in dieser tauriV2 App in das UI in App.jsx integriert werden. Dazu soll über das UI der Input für eine Ausführung der Calculator.run Methode gegeben werden und das Ergebnis entsprechend angezeigt.
Dafür soll man in der Ansicht einer Bar neben dem "Exportieren"-Button einen "Event-Rechner"-Button im selben Stil haben. Dieser leitet dann auf eine neue Ansicht, in der man die Parameter des Rechners (total_visitors, non_alcoholic_visitors, duration_hours, drinks_per_person_hour, buffer: f64, peak_amplitude: f64) eingeben können soll. Außerdem soll man aus einem DropDown eine der in der App existierenden Bars auswählen können. Von dieser ausgewählten Bar sollen dann die Drinks/Rezepte/Zutaten für den Rechner verwendet werden.
Auf diese Event-Rechner-Ansicht soll man auch über die Sidebar/Startseite mit einem neuen Tab/Kachel kommen können.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# Calculator-UI-02
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- In der Event-Rechner Ansicht sollen Peak Breite (prozentual) und Peak Zeitpunkt (prozentual) bearbeitet werden können (sie sollen nicht mehr hardcoded sein).
- Die Popularität der Drinks soll in einer embedded scrollable Liste beim Event-Rechner eingestellt werden können. Sie soll über die gesamte Breite gehen. Die Popularität soll mit einem Slider eingestellt werden können. Rechts neben dem Slider soll der korrespondierende Prozentwert angezeigt werden (1%-Schrittgröße, max. 100% Popularität).
- Alle Werte, die in der Event-Rechner-Ansicht Prozent-Angaben darstellen (also: Peak Amplitude, Puffer, Peak Breite und Peak Zeitpunkt) sollen im UI als ganzahlige Prozentzahlen eingegeben werden können (keine Nachkommastellen) und dann für die Berechnung umgewandelt werden.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# Calculator-UI-03
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- Im Event-Rechner soll ein Switch hinzugefügt werden, der Advanced-Settings toggled. Die folgenden Optionen im Event-Rechner sollen nur im Advanced-Modus sichtbar sein und sonst auf den jeweiligen default-Werten stehen: Peak Amplitude (default: 50), Peak Breite (default: 22), Peak Zeitpunkt (default: 55), avg Drinks/h (default: 1.5), Drink-Popularitäten (default: 50 bei allen).
- Der Event-Rechner soll immer auf den letzten Einstellungen bleiben, wenn die App geschlossen wird oder woanders hin navigiert wird, soll man nicht alles neu einstellen müssen.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# PDF-Export-Rework-01
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- statt einem Pop-Up soll die PDF-Export-Ansicht eine eigene Seite sein. Sie soll weiterhin von jeder Bar-Seite über den "Exportieren"-Button erreichbar sein. Auf der Seite kann dann, wie mit einem "Tab" zwischen Barkarte und Zubereitungskarte gewechselt werden. Es folgt die Beschreibung, wie die Seite je nach Auswahl des Tabs aussieht. Nicht mehr und nicht weniger als das soll jeweils zu sehen sein (explizit auch keine Einstellung zu Hoch-/Querformat). Für beide Kartenarten ist eine HTML Datei angehängt (mit einer Beispielimplementierung für Silvester). Diese soll in ein Layout umgewandelt werden, das nach den folgenden Optionen customised werden kann.
- Optionen Barkarte (von oben nach unten):
  - Farbschema: Primary (Überschrift und Kachel-Überschriften, also Drink Namen), Secondary (restlicher Text in den Kacheln) und Hintergrund (der Kacheln) jeweils mit HEX-Colourpicker.
  - Schriftart: Primary (Überschrift und Kachel-Überschriften, also Drink Namen), Secondary (restlicher Text in den Kacheln) mit Dropdown
  - Hintergrundbild: PNG/JPG/SVG entweder mit URL oder local file
  - Extras: (jeweils mit 3-Way Switch - also in der Mitte auch möglich, wenn keine der beiden Optionen)
    - Slot 1 (rechts oben, wo bei dem Beispiel "alkoholfrei" steht), default nur alkoholfrei: Alcometer (schon im HTML implementiert aber nicht eingebaut in die Kacheln) mit dem entsprechenden ABV des Drinks und Schrift alkoholfrei, wenn alkoholfrei / nur Schrift alkoholfrei, sonst nichts
    - Slot 2 (links unten, wo bei dem Beispiel die Zutaten stehen), default Zutaten: Zutaten (ohne Mengenangaben, sortiert nach ABV, ohne feste Zutaten) / Beschreibung
    - Slot 3 (rechts unten, wo bei dem Beispiel nichts steht), default nichts: Labels (der Drinks aus der Bar) / Glasgröße
  - Sortierung: DropDown auswählbar zwischen alphabetisch (default) und ABV
  - Skalierung: mit Slider von 0 bis 100% (1%-Schritte), Anzeige daneben, wie viel. Soll die Contents des PDF skalieren.
- Optionen Zubereitungskarte (von oben nach unten):
  - Schriftart: Primary (Überschrift und Kachel-Überschriften, also Drink Namen), Secondary (restlicher Text in den Kacheln) mit Dropdown
  - Sortierung: DropDown auswählbar zwischen alphabetisch (default) und ABV
  - Skalierung: mit Slider von 0 bis 100% (1%-Schritte), Anzeige daneben, wie viel. Soll die Contents des PDF skalieren.
- Bei beiden soll unten ein Live-Preview angezeigt werden, das genau das anzeigt, was auch gespeichert wird. Wenn man auf "Exportieren" drückt soll nicht der "Drucken"-Dialog, sondern direkt der normale "Speicher"-PopUp kommen, um ein PDF abzuspeichern.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# PDF-Export-Rework-02
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
- Bei der PDF-Export-Ansicht sollen die folgenden Änderungen an den beiden Karten vorgenommen werden:
- Bei beiden soll der Skalierungs-Slider neben dem Sortierungs-DropDown sein. Außerdem stimmt momentan der Slider nicht mit dem App-Theme überein (gute Version der Slider findet sich beim Event-Calculator).
- Für beide Karten soll die Überschrift (also im Beispiel Silvester 2026 - ...karte) größer sein. In der Zubereitungskarte sind die Drink-Überschriften auch etwas zu klein.
- Bei beiden kann die Box mit den Optionen und dem Live-Preview etwas breiter sein.
- Optionen Zubereitungskarte: statt POUR / SHAKE / STIR sollen die jeweiligen farbigen Icons vor die Zutaten gestellt werden (sh. HTML-Beispiel). Außerdem sollen sie nicht nummeriert sein. Dabei gilt: SHAKE kommt vor STIR kommt vor POUR kommt vor GARNISH, intern nach ABV sortieren. Die Mengen der Zutaten sollen nicht in Klammern stehen, sondern in der aktuell ausgewählten App-Einheit (ml/oz) zwischen Icon und dem Namen der Zutat stehen. Es soll in den Optionen einen Switch geben, mit dem man die Legende (sh. HTML-Beispiel) für die Icons (de-)aktivieren kann.
- Optionen Barkarte: Wenn sowohl Slot 2 als auch Slot 3 deaktiviert sind (also beide Switches in der Mitte sind), soll sowohl die Separator-Linie, als auch der untere Teil der Kacheln entfernt werden (es steht dann nur noch der Titel des Drinks und opt. Slot 1 da). Wichtig hier: Dann soll der obere Part auch vertikal in der Mitte stehen.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.

# PDF-Export-Rework-03
Ich will in der angehängten App folgende Verbesserungen / Veränderungen vornehmen:
Momentan ist der tatsächliche Export fehlerhaft. Wenn man auf "Exportieren" drückt, kann man die Datei zwar, wie gefordert, abspeichern, aber sie lässt sich nicht öffnen. Jedes Programm sagt mir, dass die Datei corrupted ist und nicht gefixed werden kann. Wenn ich die Dateinamenerweiterung auf HTML ändere, lässt sich die Datei öffnen (sie hat zwar offensichtlicherweise nicht das eingestellte Hintergrundbild). Ich sehe auch, dass momentan tatsächlich alles einfach als HTML geparsed wird. Die Ausgabe soll ein nach den Einstellungen angepasstes PDF (sh. angehängte Beispiele) sein. Wichtig ist, dass das erstellte PDF genau so formatiert und gestyled ist, wie das HTML template (das ist der Kern dieses Exports, ein styled PDF zu bekommen, das dem angehängten HTML template folgt). Essenziell soll es sein, als hätte man das HTML template mit diesen Eingaben ausgedruckt.
Gib mir keines Wegs eine komplett überarbeitete Version der gesamten Datei, sondern pro Stichpunkt jeweils den vollständigen zu ändernden Code und den Code, mit dem er ersetzt werden soll.


show in ingredients für zutaten