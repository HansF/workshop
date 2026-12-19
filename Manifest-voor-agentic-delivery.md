# Manifest voor agentic delivery

*Hoe we digitale services voor Gent bouwen, beheren en blijven verbeteren*

**Stel dat we op een namiddag een toepassing kunnen bouwen. Hoeveel tijd winnen we dan als we drie weken moeten wachten op een testomgeving? En wie zorgt ervoor dat die toepassing over vijf jaar nog werkt?**

Agentic delivery is ons model om nieuwe en bestaande services te ontwikkelen, op te leveren en te beheren. We geven AI-agenten de ruimte om binnen een afgebakende opdracht zelf werk te plannen, uit te voeren en het resultaat te controleren. Zo verandert de manier waarop we het werk verdelen en wijzigingen opleveren.

Als we die manier van werken ernstig nemen, moeten we de hele keten durven herdenken. Hoe krijgen we de vraag van een stadsdienst scherp? Wat kopen we aan, wat hergebruiken we en wat bouwen we zelf? Hoe richten we onze infrastructuur in? Hoe krijgen we een wijziging veilig in productie? En hoe houden we het geheel beheersbaar?

We starten met een experimenteeromgeving waarin we die vragen aan de hand van echte opdrachten onderzoeken. Deze veertien principes geven richting aan de keuzes die we daarbij maken.

## 01 — We verbinden systemen en dragen er blijvend zorg voor

We beginnen bij het werk van onze klanten. Als een medewerker gegevens uit drie toepassingen moet overtypen, willen we weten waarom die gegevens vandaag niet doorstromen. Misschien volstaat één koppeling en kunnen we een vierde toepassing uitsparen.

We vertrekken van de technologie die we al in huis hebben. We combineren bestaande services, configureren producten, kopen aan en schrijven zelf software waar dat zinvol is. Ook na de ingebruikname blijven we verantwoordelijk voor de systemen en hun onderlinge samenhang.

Voor elk systeem en elke koppeling maken we duidelijk wie instaat voor het beheer. We volgen op of gegevens correct blijven doorstromen en gaan bij elke wijziging na wat de gevolgen zijn voor de andere systemen en de mensen die ermee werken.

## 02 — We bouwen voort op onze ervaring

We hebben geleerd om systemen via API’s met elkaar te laten praten, de toegang via gateways te regelen en verantwoordelijkheden over verschillende services te verdelen. Die ervaring komt van pas wanneer we agenten toegang geven tot onze systemen.

Bij elke bestaande afspraak vragen we ons af welk probleem ze oplost. Soms zit er een belangrijke les achter die we dreigen te vergeten. Soms is het probleem al jaren verdwenen en hebben we de procedure behouden.

## 03 — We maken experimenteren eenvoudig

Wie een idee wil toetsen, moet snel een eigen omgeving kunnen opzetten, er iets in uitproberen en ze weer afbreken. Vooraf is duidelijk welke gegevens, systemen en middelen beschikbaar zijn en welke acties een agent mag uitvoeren.

Een mislukte proef mag weinig tijd en geld kosten. We delen wat we wilden uitzoeken, wat er gebeurde en wat we daaruit leerden. Ook de vaststelling dat we ergens beter mee stoppen, is een bruikbaar resultaat.

## 04 — We nemen bestaande services mee in het nieuwe deliverymodel

We kunnen een bestaande service blijven gebruiken en stap voor stap overstappen op agentic delivery zonder de service te herschrijven. Zo kan een agent eerst tests toevoegen die het huidige gedrag vastleggen. Bij een volgende wijziging kan hij ook de code aanpassen en de uitrol voorbereiden.

Onze bestaande systemen houden de dienstverlening van de stad draaiende. Waar een nieuwe architectuur nodig is, bouwen we die ernaast. We verbinden beide via goed beschreven interfaces, open standaarden en gedeelde services.

Zo kunnen we één functie tegelijk vernieuwen en in de praktijk nagaan of de dienstverlening erop vooruitgaat. We zorgen dat we bij problemen kunnen terugschakelen. Zodra de nieuwe oplossing zich bewezen heeft, nemen we de overbodige onderdelen uit dienst.

## 05 — We ontwerpen voor mensen en agenten

Een nieuwe collega moet kunnen achterhalen waarom een toepassing bestaat, welke regels ze volgt en hoe je nagaat of een wijziging correct is. Een agent heeft diezelfde context nodig.

We leggen de bedoeling, de uitzonderingen en de verwachte resultaten vast in leesbare specificaties, met concrete voorbeelden en uitvoerbare tests. We maken duidelijk welke services een agent kan aanroepen, waar zijn bevoegdheid eindigt en wanneer hij een beslissing aan een mens moet voorleggen.

## 06 — We kiezen voor digitale soevereiniteit

We weten welke software we in beheer hebben, waar onze gegevens staan, wat het geheel kost en van wie we afhankelijk zijn. We houden voldoende kennis in eigen huis om onze systemen te begrijpen, te beheren, te wijzigen en te vervangen.

Kunnen we de dienstverlening voortzetten als een leverancier wegvalt, een licentiemodel verandert of een AI-model verdwijnt? Waar dat vandaag moeilijk is, maken we de afhankelijkheid zichtbaar en werken we ze gericht weg.

## 07 — We kiezen voor open source

Open source is ons uitgangspunt. We willen kunnen onderzoeken hoe een component werkt, fouten kunnen oplossen en verbeteringen kunnen delen. We kiezen voor open standaarden, protocollen en bestandsformaten zodat onderdelen vervangbaar blijven.

Kiezen we voor een gesloten product, dan leggen we vast waarom. We zoeken vooraf uit hoe we onze gegevens en configuratie terugkrijgen, wat een overstap zou kosten en welke alternatieven we hebben.

## 08 — We houden de vrijheid om te migreren

We willen een toepassing vlot van onze eigen infrastructuur naar een private of publieke cloud kunnen verplaatsen, en even vlot terug. We houden daarom de instellingen die bij een specifieke omgeving horen apart van de toepassingscode.

We testen die vrijheid door de toepassing elders op te zetten, de gegevens over te brengen en de werking te controleren. Ook voor AI-modellen en de services die ze aanbieden, toetsen we wat een overstap betekent voor kwaliteit, kostprijs en werking.

## 09 — Code is onze bron van waarheid

Onze Git-repositories vormen de basis van ons technisch geheugen. We leggen er vast hoe een systeem hoort te werken en hoe we het opbouwen. Bij de broncode bewaren we ook de functionele specificaties, architectuurbeslissingen, infrastructuur, configuratie, beleidsregels, tests, documentatie en instructies voor agenten. Wachtwoorden, sleutels en andere geheimen beheren we buiten Git.

We maken wijzigingen zichtbaar en bespreekbaar. Wie later een beslissing moet herbekijken, vindt ook de reden terug. Die kennis moet beschikbaar blijven als een collega vertrekt, een opdracht afloopt of een gesprek met een agent eindigt.

### We ontwerpen in alle openheid en beheren onze geheimen zorgvuldig

We zijn open over alle onderdelen van ons technisch ontwerp. We leggen uit hoe onze systemen samenwerken, welke aannames we maken en welke afwegingen onze keuzes bepalen. We wijzen *security by obscurity* af. Ook als iedereen precies weet hoe een toepassing werkt en hoe we ze beveiligen, moet ze veilig blijven.

Binnen onze organisatie maken we informatie zo breed mogelijk toegankelijk. Wie de toegang beperkt, legt vast waarom dat nodig is en voor wie de beperking geldt.

We houden zo weinig mogelijk wachtwoorden, sleutels en toegangstokens bij. Voor elk geheim leggen we vast wie het beheert en welke mensen, services en agenten het nodig hebben. We zorgen dat geheimen nooit in logbestanden of foutmeldingen terechtkomen. We bewaren elk geheim versleuteld, beperken de toegang tot die groep en vervangen het tijdig. Zodra het overbodig is, trekken we het in en verwijderen we het.

## 10 — We maken onze builds reproduceerbaar

We leggen vast met welke versies van tools en bibliotheken we onze software bouwen. Met dezelfde broncode en dezelfde invoer willen we telkens een identiek softwarepakket kunnen maken. We automatiseren het bouwproces, de uitrol en de controles. We testen ook of we een volledige omgeving vanaf nul kunnen opbouwen.

Een agent kan morgen een andere oplossing voorstellen. Van de versie die vandaag in productie draait, moeten we precies kunnen achterhalen hoe ze tot stand kwam en hoe we ze opnieuw bouwen.

## 11 — We maken controle deel van het werk

Hoe sneller we wijzigingen doorvoeren, hoe sneller we moeten kunnen vaststellen of ze correct en veilig zijn. We bouwen controles op kwaliteit, beveiliging en privacy in de oplevering in. We automatiseren wat we betrouwbaar kunnen toetsen.

We geven agenten alleen de rechten die hun opdracht vereist. We kunnen elke actie van een agent achterhalen. Ook na de uitrol volgen we de werking van de service op, zodat we bij problemen tijdig kunnen ingrijpen. Hoe groter de mogelijke impact, hoe strenger de controle.

## 12 — We nemen verantwoordelijkheid voor wat we opleveren

**Wie het werk ook uitvoert, wij blijven aanspreekbaar op het resultaat.**

Voor we een toepassing in gebruik nemen, is duidelijk wie ze beheert, wie bij een incident ingrijpt en wie beslist over wijzigingen. We moeten de werking kunnen uitleggen, een fout kunnen onderzoeken en de dienstverlening kunnen herstellen.

Ook als we een toepassing uit dienst nemen, blijven we verantwoordelijk voor wat er met de gegevens gebeurt. We bepalen welke gegevens we overdragen, bewaren of verwijderen.

## 13 — We kiezen voor duurzaamheid en werken circulair

Kunnen we een bestaande service uitbreiden zodat ook een andere stadsdienst ermee aan de slag kan? Voor we iets nieuws bouwen of aankopen, bekijken we wat we kunnen delen, herstellen of hergebruiken. We ontwerpen software zo dat we onderdelen afzonderlijk kunnen vervangen en de rest langer kunnen gebruiken.

We houden van bij de start rekening met de budgettaire grenzen van de stad. Ook als we sneller en goedkoper kunnen bouwen, moeten we de toepassing jarenlang kunnen beheren, beveiligen en ondersteunen. Samen met de betrokken stadsdienst ramen we de kosten over de hele levensduur en gaan we na of daar budget voor is.

We wegen de meerwaarde voor Gent af tegen die kosten, het energieverbruik en het grondstoffengebruik. Soms is het duurzamer om toepassingen samen te voegen of stop te zetten. Dan schakelen we ongebruikte infrastructuur uit en geven we bruikbare apparatuur een tweede leven.

## 14 — We leren als organisatie

We betrekken de mensen die het werk kennen bij de eerste proef. Analisten, ontwikkelaars, architecten, beheerders en gebruikers beoordelen samen wat er beter gaat, waar het werk zich verplaatst en welke nieuwe risico’s ontstaan.

We delen onze bevindingen, ook als ze onze verwachtingen tegenspreken. Wat werkt, maken we bruikbaar voor andere teams. We geven collega’s de tijd om ermee te leren werken en passen onze afspraken én dit manifest aan op basis van wat we leren.

---

## Waar we beginnen

We starten met een klein team en één concrete vraag van een stadsdienst. We doorlopen de hele keten, van de eerste analyse tot een werkende proef die een andere collega zelfstandig kan opzetten, controleren, aanpassen en herstellen.

We toetsen met de gebruikers of de oplossing hun werk verbetert. We meten de volledige doorlooptijd, brengen de wachttijden in kaart en ramen de kosten van het beheer. Daarna beslissen we samen wat naar productie kan, wat verder onderzoek vraagt en wat we weer afbreken.

**We houden de kennis in huis.**  
**We bepalen zelf hoe onze architectuur evolueert.**  
**We staan in voor onze keuzes en de gevolgen ervan.**
