const bookingsList = document.getElementById("bookings-list");
const bookingStatus = document.getElementById("booking-status");

function bookingCard(booking, roomName) {
  const card = document.createElement("article");
  card.className = "booking-card";
  const info = document.createElement("div");
  info.className = "booking-info";
  const heading = document.createElement("h2");
  heading.textContent = roomName;
  info.append(heading);
  for (const [label, value] of [
    ["Club", booking.clubName],
    ["Date", booking.date],
    ["Time", booking.startTime + " – " + booking.endTime],
    ["Purpose", booking.purpose],
  ]) {
    const line = document.createElement("p");
    const title = document.createElement("strong");
    title.textContent = label + ": ";
    line.append(title, value);
    info.append(line);
  }

  const cancel = document.createElement("button");
  cancel.className = "btn btn-danger";
  cancel.textContent = "Cancel";
  cancel.addEventListener("click", async () => {
    cancel.disabled = true;
    try {
      await deleteBooking(booking.id);
      bookingStatus.className = "status-message success";
      bookingStatus.textContent = "Booking canceled.";
      await renderBookings();
    } catch (error) {
      bookingStatus.className = "status-message error";
      bookingStatus.textContent = error.message;
      cancel.disabled = false;
    }
  });
  card.append(info, cancel);
  return card;
}

async function renderBookings() {
  try {
    const [bookings, rooms] = await Promise.all([getBookings(), getRooms()]);
    if (!bookings.length) {
      bookingsList.innerHTML = '<p class="empty-msg">No bookings yet. <a href="booking.html">Book a room</a> to get started.</p>';
      return;
    }
    const names = new Map(rooms.map(room => [room.id, room.name]));
    bookingsList.replaceChildren(...bookings.map(booking =>
      bookingCard(booking, names.get(booking.roomId) || booking.roomId)
    ));
  } catch {
    bookingsList.textContent = "Could not load bookings. Refresh the page to try again.";
  }
}

renderBookings();
