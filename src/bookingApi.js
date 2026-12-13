const baseUrl = "https://6b1d8acf7373e3cd83ed300f.mockapi.io";

function sendRequest(url, options) {
  return fetch(url, options).then((response) => {
    if (!response.ok) {
      throw new Error("Request failed");
    }
    return response.json();
  });
}

export function createBooking(booking) {
  return sendRequest(`${baseUrl}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(booking),
  });
}

export function getBooking(id) {
  return sendRequest(`${baseUrl}/bookings/${id}`);
}

export function sendMessage(message) {
  return sendRequest(`${baseUrl}/messages`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
  });
}
