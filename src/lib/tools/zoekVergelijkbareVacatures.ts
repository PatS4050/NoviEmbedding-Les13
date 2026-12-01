//Hier komt de tool voor vergelijken van vacatures
import { tool } from 'ai';
import { z } from 'zod';
import { zoekVergelijkbareVacatures as haalVergelijkbareVacaturesOp } from '@/lib/vacature/cruds';

export const zoekVergelijkbareVacatures = tool({
    description:
        'Zoek vacatures die inhoudelijk lijken op een specifieke, eerder opgeslagen vacature. Gebruik hiervoor het ID van die vacature. Gebruik deze tool niet voor actuele vacatures via Adzuna.',

    inputSchema: z.object({
        vacatureId: z.string().uuid().describe(
            'Het ID van de opgeslagen vacature waarvoor vergelijkbare vacatures gezocht moeten worden.'
        ),
    }),

    execute: async ({ vacatureId }) => {
        return await haalVergelijkbareVacaturesOp(vacatureId);
    },
});