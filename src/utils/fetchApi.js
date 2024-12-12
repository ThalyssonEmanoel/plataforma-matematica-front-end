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

        return {
            data: data,
            isError: false,
            error: null,
        };
    } catch (error) {
        return {
            data: [],
            isError: true,
            error: [{ message: error?.message || "Erro inesperado" }],
        };
    }
}
