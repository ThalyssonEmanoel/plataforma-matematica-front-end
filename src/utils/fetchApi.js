import { getCookie } from "@/actions/handleCookie.js"; // Import getCookie

export async function fetchApi(url, method, body = null, token = null) {
  try {
    const options = {
      method,
      headers: {},
    };

    // Get the access_token from the cookie if token is not provided
    if (token === null) {
      token = await getCookie("access_token");
    }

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
    const data = await response.json();

    return data;
  } catch (error) {
    return { isError: true, message: error.message };
  }
}
