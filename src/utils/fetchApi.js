export async function fetchApi(url, method, body = null, token = null) {
    try {
        const options = {
            method,
            headers: {},
        };

        // Adiciona o token ao cabeçalho, se fornecido
        if (token) {
            options.headers["Authorization"] = `Bearer ${token}`;
        }

        // Configura o body (FormData ou JSON)
        if (method !== "GET" && body) {
            if (body instanceof FormData) {
                options.body = body; // FormData
            } else {
                options.body = JSON.stringify(body);
                options.headers["Content-Type"] = "application/json"; // JSON
            }
        }

        const response = await fetch(url, options);
        console.log(response)
        const data = await response.json();
        console.log(data)

        if (!response.ok) {
            throw new Error(data.message || "Erro desconhecido");
        }

        return data;
    } catch (error) {
        console.error("Erro na API:", error);
        return { isError: true, message: error.message };
    }
}
