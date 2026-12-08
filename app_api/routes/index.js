const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();

const authController = require('../controllers/authentication');
const tripsController = require('../controllers/trips');

/**
 * Middleware to validate the JWT for protected API endpoints.
 * @param req
 * @param res
 * @param next
 * @returns {*}
 */
function authenticateJWT(req, res, next) {
    const authHeader = req.headers['authorization'];
    // console.log('Auth Header: ' + authHeader);

    // Require an Authorization header for protected endpoints.
    if (!authHeader) {
        return res.status(401).json({
            message: 'Authorization header is required.'
        });
    }

    if (authHeader == null) {
        console.log('Auth Header Required but NOT PRESENT!');
        return res.sendStatus(401);
    }

    let headers = authHeader.split(' ');
    if(headers.length < 1) {
        console.log('Not enough tokens Auth Header: ' + headers.length);
        return res.sendStatus(501);
    }

    const token = authHeader.split(' ')[1];
    // console.log('Token: ' + token);

    if (token == null) {
        console.log('Null Bearer Token');
        return res.sendStatus(401);
    }

    // console.log(process.env.JWT_SECRET);
    // console.log(jwt.decode(token));
    jwt.verify(token, process.env.JWT_SECRET, (err, verified) => {
        if (err) {
            return res.sendStatus(401).json({
                message: 'Token Validation Error!'
            });
        }

        // Store the decoded JWT payload on the request.
        req.auth = verified;

        // Continue only after successful authentication.
        next();
    });
}

router.route("/register").post(authController.register);
router.route("/login").post(authController.login);

// Define route for our trips endpoint
router
    .route('/trips')
    .get(tripsController.tripsList)
    .post(authenticateJWT, tripsController.tripsAddTrip);

// GET Method routes tripsFindByCode - requires parameter
router
    .route('/trips/:tripCode')
    .get(tripsController.tripsFindByCode)
    .put(authenticateJWT ,tripsController.tripsUpdateTrip)
    .delete(authenticateJWT ,tripsController.tripsDeleteTrip);

module.exports = router;