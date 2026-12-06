// Keep all requests to the Express API in one place.
async function requestJson(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const details = await response.json().catch(() => ({}));
    throw new Error(details.error || "The request failed. Please try again.");
  }
  return response.json();
}

function getRooms() {
  return requestJson("/api/rooms");
}

function getRoomById(id) {
  return requestJson("/api/rooms/" + encodeURIComponent(id));
}

function getBookings() {
  return requestJson("/api/bookings");
}

function createBooking(bookingData) {
  return requestJson("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });
}

function deleteBooking(id) {
  return requestJson("/api/bookings/" + encodeURIComponent(id), { method: "DELETE" });
}
