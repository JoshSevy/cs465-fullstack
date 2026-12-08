const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');

// GET /trips - lists all the trips
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client.
const tripsList = async (req, res) => {
    const q = await Model
        .find({})
        .exec();

        // Uncomment the following line to show results of query
        // in the console.
        // console.log(q);

    if (!q) {
        // Database returned no data
        return res
            .status(404)
            .json(err);
    } else {
        // Return resulting trip list
        return res
            .status(200)
            .json(q);
    }
};

// POST /trips - Adds a new trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsAddTrip = async (req, res) => {
    const newTrip = new Trip({
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
  });

  const q = await newTrip.save();

  if (!q) {
    // Database returned no data
    return res
        .status(404)
        .json(err);
  } else {
    // Return resulting trip list
    return res
        .status(200)
        .json(q);
  }

  // Uncomment the following line to show results of operation on the console.
  // console.log(q);
};

// GET: /trips/:tripCode - lists a single trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client.
const tripsFindByCode = async (req, res) => {
    const q = await Model
        .findOne({ code: req.params.tripCode }) // Return single record
        .exec();

    // Uncomment the following to show results of query
    // in the console.
    // console.log(q);

    if (!q) {
        // Database returned no data
        return res.status(404).json(res.error);
    } else {
        // Return resulting trip list
        return res.status(200).json(q);
    }
};

// PUT: /trips/:tripCode - Adds a new Trip
// Regardless of outcome, response must include HTML status code
// and JSON message to the requesting client
const tripsUpdateTrip = async(req, res) => {
// Uncomment for debugging
//     console.log(req.params);
//     console.log(req.body);
    const q = await Model
        .findOneAndUpdate(
            { 'code' : req.params.tripCode },
            {
                code: req.body.code,
                name: req.body.name,
                length: req.body.length,
                start: req.body.start,
                resort: req.body.resort,
                perPerson: req.body.perPerson,
                image: req.body.image,
                description: req.body.description
            }
        )
        .exec();

    if(!q) {
        // Database returned no data
        return res
            .status(400)
            .json(err);

    } else {
        // Return resulting updated trip
        return res
            .status(201)
            .json(q);
    }
};

/**
 * DELETE /api/trips/:tripCode - Deletes a trip by tripCode
 * Removes a trip from MongoDB using its tripCode.
 */
const tripsDeleteTrip = async (req, res) => {
    try {
        const q = await Model
            .findOneAndDelete({
                code: req.params.tripCode
            })
            .exec();

        if (!q) {
            return res.status(404).json({
                message: 'Trip not found.'
            });
        }

        return res.status(204).send();
    } catch (err) {
        return res.status(500).json({
            message: "Unable to delete trip.",
            error: err
        })
    }
}

module.exports = {
    tripsAddTrip,
    tripsDeleteTrip,
    tripsFindByCode,
    tripsList,
    tripsUpdateTrip
};