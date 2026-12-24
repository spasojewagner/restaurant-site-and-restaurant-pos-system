const express = require("express");
const router = express.Router();
const { isVerifedUser } = require("../middlewares/tokenverification");
const { addReservation, getReservations, updateReservation, deleteReservation } = require("../controllers/ReservationController");

// Ruta za dodavanje rezervacije (POST)
router.route("/").post(addReservation)

// Ruta za dobijanje svih rezervacija (GET)
router.route("/").get(isVerifedUser, getReservations)

router.route("/:id").put(isVerifedUser, updateReservation);

router.route("/:id").delete(isVerifedUser, deleteReservation)

module.exports = router;


