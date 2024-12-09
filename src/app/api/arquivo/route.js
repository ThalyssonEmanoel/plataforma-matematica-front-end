import env from "dotenv";
env.config();

export async function GET(req) {
    const { searchParams } = new URL(req.url);

    // URL da API com o caminho fornecido como parâmetro
    const path = searchParams.get('path');
    const fileUrl = `${process.env.NEXT_PUBLIC_API_URL}arquivos/${path}`;

    try {
        const response = await fetch(fileUrl);

        if (!response.ok) {
            throw new Error('Erro ao obter o arquivo');
        }

        const contentType = response.headers.get('Content-Type');
        const contentDisposition = response.headers.get('Content-Disposition');
        const buffer = await response.arrayBuffer();

        return new Response(Buffer.from(buffer), {
            headers: {
                'Content-Type': contentType || 'application/octet-stream',
                'Content-Disposition': contentDisposition || 'inline',
            },
        });
    } catch (error) {
        console.error('Erro ao obter o arquivo:', error);
        return new Response(JSON.stringify({ message: 'Erro ao obter o arquivo' }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' },
        });
    }
}
