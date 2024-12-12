export async function fetchApi(url, method) {
    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-type": "application/json",
            }
        });

        const data = await response.json();

        return {
            data: data,
            isError: false,
            error: null
        }
    } catch (error) {
        return {
            data: [],
            isError: true,
            error: [{ message: error?.message || "Erro inesperado" }]
        }
    }
}
