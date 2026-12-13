const express = require('express'); // Express App
const router = express.Router(); // Router logic


// This is where we import the conrtrollers we will route
const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");

router.route("/register").post(authController.register);

router.route('/login').post(authController.login);

// define route for our trips endpoint
router
  .route("/trips")
  .get(tripsController.tripsList)      // GET Method routes tripsList
  .post(tripsController.tripsAddTrip); // POST Method Adds a Trip

// GET Method routes tripsFindByCode - requires parameter
// PUT Method routes tripsUpdateTrip - requires parameter
router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .delete(tripsController.tripsDeleteTrip)
  .put(tripsController.tripsUpdateTrip);

module.exports = router;