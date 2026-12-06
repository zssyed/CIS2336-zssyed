const form = document.getElementById("booking-form");
const statusEl = document.getElementById("form-status");
const submitButton = form.querySelector('button[type="submit"]');

async function populateRoomSelect() {
  const select = form.elements.roomId;
  try {
    const rooms = await getRooms();
    for (const room of rooms) {
      select.add(new Option(room.name + " (capacity: " + room.capacity + ")", room.id));
    }
    submitButton.disabled = rooms.length === 0;
    if (!rooms.length) statusEl.textContent = "No rooms are available.";
  } catch {
    submitButton.disabled = true;
    statusEl.className = "status-message error";
    statusEl.textContent = "Rooms could not be loaded. Refresh the page to try again.";
  }
}

async function handleBookingSubmit(event) {
  event.preventDefault();
  const booking = Object.fromEntries(new FormData(form));
  booking.clubName = booking.clubName.trim();
  booking.purpose = booking.purpose.trim();
  statusEl.className = "status-message error";
  if (!booking.clubName || !booking.purpose) {
    statusEl.textContent = "Enter a club name and meeting purpose.";
    return;
  }
  if (booking.endTime <= booking.startTime) {
    statusEl.textContent = "End time must be after start time.";
    return;
  }
  submitButton.disabled = true;
  statusEl.textContent = "";
  try {
    await createBooking(booking);
    statusEl.className = "status-message success";
    statusEl.textContent = "Room booked successfully! View it in My Bookings.";
    form.reset();
  } catch (error) {
    statusEl.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
}

form.addEventListener("submit", handleBookingSubmit);
populateRoomSelect();
