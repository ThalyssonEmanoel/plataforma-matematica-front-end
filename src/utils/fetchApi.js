export async function fetchApi(url, method, body = null) {
    try {
        const options = {
            method: method,
            headers: {
                "Content-type": "application/json",
            },
        };

        if (method !== "GET" && body) {
            options.body = JSON.stringify(body);
        }

        const response = await fetch(url, options);

        const data = await response.json();
        
        // A requisição não irá cair no catch, apenas se der erro no front-end o erro da api deve se validado aqui do try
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
        return {
            data: [],
            isError: true,
            error: [{ message: error?.message || "Erro inesperado" }],
        };
    }
}
