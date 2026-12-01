// Les 13: tool die op betekenis zoekt in de opgeslagen vacatures.

// TODO: maak met tool() een tool zoekOpgeslagenVacatures met:
//   - een description die het verschil duidelijk maakt met zoekVacatures (nieuwe vacatures via de externe API)
//   - een inputSchema met een zoekvraag en een filter dat null mag zijn, zoals niveau
//   - een execute-functie die zoekOpBetekenis() uit src/lib/vacature/cruds.ts aanroept
// Deze tool haalt alleen iets op en heeft dus geen goedkeuring nodig.
// DONE
import { tool } from 'ai';
import { z } from 'zod';
import { zoekOpBetekenis } from '@/lib/vacature/cruds';

export const zoekOpgeslagenVacatures = tool({
    description:
        'Zoek op betekenis in vacatures die eerder in de eigen database zijn opgeslagen. Gebruik deze tool voor opgeslagen vacatures, niet voor actuele vacatures via Adzuna.',

    inputSchema: z.object({
        zoekvraag: z.string().describe(
            'Waar zoekt de gebruiker naar? Bijvoorbeeld: React developer'
        ),
        functie: z.string().nullable().describe(
            'Optioneel filter op functietitel, bijvoorbeeld developer, frontend of backend'
        ),
        niveau: z.enum(['junior', 'medior', 'senior', 'onbekend'])
            .nullable()
            .describe('Optioneel filter op niveau, of null voor alle niveaus'),
    }),

    execute: async ({ zoekvraag, functie, niveau }) => {
        return await zoekOpBetekenis(zoekvraag, functie, niveau);
    },
});
