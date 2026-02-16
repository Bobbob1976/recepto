# Recepto - Afbeeldingen Beheren

## Aanbevolen Formaat
- **Resolutie:** 800x600 pixels (4:3 verhouding)
- **Bestandstype:** JPG of PNG
- **Bestandsgrootte:** Max 500KB voor snelle laadtijd

## Afbeeldingen Toevoegen/Aanpassen

### Methode 1: Via de App (Binnenkort beschikbaar)
1. Open een recept
2. Klik op "Bewerken"
3. Klik op "Afbeelding uploaden"
4. Selecteer je afbeelding
5. Klik "Opslaan"

### Methode 2: Handmatig (Huidige methode)
1. **Sla je afbeelding op** in de `images/` folder met een duidelijke naam:
   - Bijvoorbeeld: `spekkoek.jpg`, `babi-pangang.jpg`, `atjar.jpg`
   
2. **Open `app.js`** en zoek het recept op (bijv. zoek naar `title: 'Spekkoek'`)

3. **Pas de `image` regel aan:**
   ```javascript
   image: './images/jouw-afbeelding.jpg',
   ```

4. **Refresh de app** in je browser

## Huidige Afbeeldingen
De volgende recepten hebben lokale afbeeldingen nodig:
- `./images/spekkoek.jpg` - Spekkoek (gelaagde taart)
- `./images/babi-pangang-spek.jpg` - Babi Pangang Spek (krokant buikspek)

Andere recepten hebben momenteel geen afbeelding (leeg).

## Tips
- Gebruik heldere, goed belichte foto's
- Zorg dat het eten het hoofdonderwerp is
- Gebruik een neutrale achtergrond (wit/grijs werkt goed)
- Crop de foto naar 4:3 verhouding voor beste resultaat
