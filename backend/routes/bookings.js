// Stage 2: Bookings API
//
// Endpoints to implement in this file:
//   GET    /api/bookings       -> return the full list of bookings
//   POST   /api/bookings       -> create a new booking, save it to bookings.json
//   DELETE /api/bookings/:id   -> remove a booking by id
//
// A booking object looks like this:
// {
//   "id": "b1",              // generate with Date.now().toString()
//   "roomId": "r1",
//   "clubName": "Chess Club",
//   "date": "2026-10-01",
//   "startTime": "14:00",
//   "endTime": "15:00",
//   "purpose": "Weekly meeting"
// }

const express = require("express");
const router = express.Router();
const { readData, writeData } = require("../utils/jsonStore");

// GET /api/bookings
router.get("/", (req, res) => {
  // TODO (Stage 2):
  // 1. Read bookings.json using readData()
  const bookings = readData("bookings.json");
  // 2. Send it back with res.json(...)
  res.json(bookings);
});

// POST /api/bookings
router.post("/", (req, res) => {
  // TODO (Stage 2):
  // 1. Read the new booking fields from req.body
  const { roomId, clubName, date, startTime, endTime, purpose } = req.body;

  // 2. Validate that required fields are present
  if (!roomId || !clubName || !date || !startTime || !endTime || !purpose) {
    return res.status(400).json({ error: "All fields are required." });
  }
  // Extra validation: the room must exist and the end time must come after the start time
  const rooms = readData("rooms.json");
  if (!rooms.some((r) => r.id === roomId)) {
    return res.status(400).json({ error: "That room does not exist." });
  }
  if (endTime <= startTime) {
    return res.status(400).json({ error: "End time must be after start time." });
  }
  // 3. Read the current bookings from bookings.json
  const bookings = readData("bookings.json");
  // Prevent double-booking: same room, same date, overlapping times
  const conflict = bookings.some(
    (b) =>
      b.roomId === roomId &&
      b.date === date &&
      startTime < b.endTime &&
      endTime > b.startTime
  );
  if (conflict) {
    return res
      .status(409)
      .json({ error: "That room is already booked during this time." });
  }
  // 4. Create a new booking object with a unique id
  const newBooking = {
    id: Date.now().toString(),
    roomId,
    clubName,
    date,
    startTime,
    endTime,
    purpose,
  };

  // 5. Add it to the array and writeData("bookings.json", updatedArray)
  bookings.push(newBooking);
  writeData("bookings.json", bookings);

  // 6. res.status(201).json(newBooking)
  res.status(201).json(newBooking);
});

// DELETE /api/bookings/:id
router.delete("/:id", (req, res) => {
  // TODO (Stage 2):
  // 1. Read the current bookings from bookings.json
  const bookings = readData("bookings.json");

  // 2. Filter out the booking whose id matches req.params.id
  const filtered = bookings.filter((b) => b.id !== req.params.id);

  // 3. If nothing was removed, res.status(404).json({ error: "Booking not found" })
  if (filtered.length === bookings.length) {
    return res.status(404).json({ error: "Booking not found" });
  }

  // 4. Otherwise writeData("bookings.json", filteredArray)
  writeData("bookings.json", filtered);

  // 5. res.status(200).json({ message: "Booking canceled" })
  res.status(200).json({ message: "Booking canceled" });
});

module.exports = router;
