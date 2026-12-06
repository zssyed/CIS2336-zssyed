// rooms.js — renders room cards on the Home page.

function renderRooms(rooms) {
  const container = document.getElementById("room-list");
  container.innerHTML = "";

  if (!rooms || rooms.length === 0) {
    container.innerHTML = '<p class="empty-msg">No rooms available right now.</p>';
    return;
  }

  rooms.forEach((room) => {
    const equipmentHTML = room.equipment
      .map((e) => `<span class="equipment-tag">${e}</span>`)
      .join("");

    const foodBadge = room.foodAllowed
      ? '<span class="food-badge allowed">Food Allowed</span>'
      : '<span class="food-badge not-allowed">No Food</span>';

    const card = document.createElement("div");
    card.className = "room-card";
    card.innerHTML = `
      <h2>${room.name}</h2>
      <p class="capacity">Capacity: ${room.capacity} people</p>
      <div class="equipment-list">${equipmentHTML}</div>
      ${foodBadge}
    `;
    container.appendChild(card);
  });
}

// Load rooms when the page loads
getRooms()
  .then((rooms) => renderRooms(rooms))
  .catch(() => {
    document.getElementById("room-list").innerHTML =
      '<p class="empty-msg">Could not load rooms. Make sure the server is running.</p>';
  });
