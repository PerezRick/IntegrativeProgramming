const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    getPlaces,
    addPlace,
    deletePlace,
    updatePlace
} = require("../controllers/placeController");

router.get("/", auth, getPlaces);
router.post("/", auth, addPlace);
router.delete("/:id", auth, deletePlace);
router.put("/:id", auth, updatePlace);

module.exports = router;