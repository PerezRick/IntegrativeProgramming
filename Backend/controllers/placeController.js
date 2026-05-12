const places = require("../models/placeModel");

// GET
exports.getPlaces = (req, res) => {
    if (req.user.role === "admin") {
        return res.json(places);
    }

    res.json(
        places.filter(p => p.owner === req.user.username)
    );
};

// ADD
exports.addPlace = (req, res) => {

    const newPlace = {
        id: Date.now(),
        name: req.body.name,
        location: req.body.location,
        rating: req.body.rating,
        description: req.body.description,
        owner: req.user.username
    };

    places.push(newPlace);

    res.json({
        message: "Place added successfully",
        data: newPlace
    });
};

// UPDATE (👉 ILAGAY SEPARATE FUNCTION)
exports.updatePlace = (req, res) => {

    const id = parseInt(req.params.id);

    const place = places.find(p => p.id === id);

    if (!place) {
        return res.status(404).json({ message: "Place not found" });
    }

    place.name = req.body.name;
    place.location = req.body.location;
    place.rating = req.body.rating;
    place.description = req.body.description;

    res.json({
        message: "Updated successfully",
        data: place
    });
};

// DELETE
exports.deletePlace = (req, res) => {

    const id = parseInt(req.params.id);

    const index = places.findIndex(p => p.id === id);

    if (index !== -1) {
        places.splice(index, 1);
    }

    res.json({ message: "Deleted" });
};