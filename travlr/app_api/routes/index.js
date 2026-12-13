const express = require('express'); // Express App
const router = express.Router(); // Router logic
const jwt = require('jsonwebtoken');


// This is where we import the conrtrollers we will route
const tripsController = require("../controllers/trips");
const authController = require("../controllers/authentication");

function authenticateJWT(req, res, next){
  const authHeader = req.headers["authorization"];
  if(authHeader == null)
  {
    console.log('Auth Header Required but Not present');
    return res.sendStatus(401);
  }
  let headers = authHeader.split(" ");
  if(headers.length < 1)
  {
    return res.sendStatus(501);
  }
  const token = authHeader.split(' ')[1];
  if (token == null)
  {
    return res.sendStatus(401);
  }
  const verified = jwt.verify(token, process.env.JWT_SECRET, (err, verified) => {
    if (err)
    {
      return res.sendStatus(401).json('Token Validation Error');
    }
    req.auth = verified;
  })
  next();
}

router.route("/register").post(authController.register);

router.route('/login').post(authController.login);

// define route for our trips endpoint
router
  .route("/trips")
  .get(tripsController.tripsList)      // GET Method routes tripsList
  .post(authenticateJWT, tripsController.tripsAddTrip); // POST Method Adds a Trip

// GET Method routes tripsFindByCode - requires parameter
// PUT Method routes tripsUpdateTrip - requires parameter
router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .delete(authenticateJWT, tripsController.tripsDeleteTrip)
  .put(authenticateJWT, tripsController.tripsUpdateTrip);

module.exports = router;