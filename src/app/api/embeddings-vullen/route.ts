// Les 13: tijdelijke Route Handler die embeddings berekent voor vacatures die al waren opgeslagen.
// Open /api/embeddings-vullen in de browser zodra je hem hebt gebouwd.
import { connection } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { embeddingTekst, EMBEDDING_MODEL } from '@/lib/vacature/embedding';
import { embedMany } from 'ai';

export async function GET() {
    await connection();

    // Alleen lokaal te gebruiken, niet in productie
    if (process.env.NODE_ENV !== 'development') {
        return new Response('Niet beschikbaar', { status: 404 });
    }

    // TODO: haal alle vacatures op die nog geen embedding hebben, bijvoorbeeld met .is('embedding', null)
    // DONE
    const supabase = createSupabaseServerClient();

    const { data: vacatures, error } = await supabase
        .from('vacatures')
        .select('*')
        .is('embedding', null);

    if (error) {
        throw error;
    }

    if (!vacatures || vacatures.length === 0) {
        return Response.json({
            melding: 'Er zijn geen vacatures zonder embedding.',
            bijgewerkt: 0,
        });
    }
    // TODO: maak met embedMany() in één keer de embeddings van hun embeddingTekst()
    // DONE
    const { embeddings } = await embedMany({
        model: EMBEDDING_MODEL,
        values: vacatures.map((vacature) => embeddingTekst(vacature)),
    });
    // TODO: sla elke embedding op bij de juiste vacature, met .update() en .eq('id', ...)
    // DONE
    for (const [index, vacature] of vacatures.entries()) {
        const { error } = await supabase
            .from('vacatures')
            .update({
                embedding: JSON.stringify(embeddings[index]),
            })
            .eq('id', vacature.id);

        if (error) {
            throw error;
        }
    }
    // TODO: geef terug hoeveel vacatures er zijn bijgewerkt
    // DONE

    return Response.json({
        melding: 'Embeddings succesvol aangemaakt.',
        bijgewerkt: vacatures.length,
    });

    // return Response.json({ melding: 'Nog niet gebouwd.' }, { status: 501 });
}
