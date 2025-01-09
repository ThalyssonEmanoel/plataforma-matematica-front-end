export async function fetchApi(url, method, body = null, token = null) {
    /**
     * CASO VOCÊ TENHA QUE ENVIAR O TOKEN A CHAMDA DA FUNÇÃO TEM QUE SER ASSIM,
     * const response = await fetchApi(
            process.env.NEXT_PUBLIC_API_URL + 'arquivos', // URL
            "DELETE", // Método
            null, // Corpo (opcional)
            process.env.NEXT_PUBLIC_PROFESSOR_TOKEN // Token PODE SER O DO PROFESSOR OU DO AULO
    );
    */
    try {
        const headers = {
            "Content-type": "application/json",
        };

        // Adiciona o token ao cabeçalho, se fornecido
        if (token) {
            headers["Authorization"] = `Bearer ${token}`;
        }

        const options = {
            method: method,
            headers: headers,
        };

        if (method !== "GET" && body) {
            options.body = JSON.stringify(body);
        }

        console.log(options)

        const response = await fetch(url, options);

        const data = await response.json();

        if (data.error) {
            return {
                code: data.code,
                data: data.data,
                isError: data.error,
                error: data.errors,
                message: data.message
            };
        }

        return data;
    } catch (error) {

        console.log(error)
        return {
            data: [],
            isError: true,
            error: [{ message: error?.message || "Erro inesperado" }],
        };
    }
}
