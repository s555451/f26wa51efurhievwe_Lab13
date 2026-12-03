
var express = require('express');
var passport = require('passport');
var router = express.Router();
var Account = require('../models/account');

// Homepage
router.get('/', function(req, res) {
  res.render('index', {
    title: 'My Data App',
    user: req.user
  });
});

// Register page
router.get('/register', function(req, res) {
  res.render('register', {
    title: 'Registration'
  });
});

// Register account

router.post('/register', function(req, res) {
  Account.findOne({ username: req.body.username })
    .then(function(user) {
      if (user != null) {
        return res.render('register', {
          title: 'Registration',
          message: 'Existing User'
        });
      }

      let newAccount = new Account({
        username: req.body.username
      });

      Account.register(newAccount, req.body.password, function(err, user) {
        if (err) {
          console.log("Registration error:", err);
          return res.render('register', {
            title: 'Registration',
            message: 'Registration error'
          });
        }

        if (!user) {
          return res.render('register', {
            title: 'Registration',
            message: 'Registration error'
          });
        }

        res.redirect('/');
      });
    })
    .catch(function(err) {
      console.log("Database error:", err);
      res.render('register', {
        title: 'Registration',
        message: 'Registration error'
      });
    });
});


// Login page
router.get('/login', function(req, res) {
  res.render('login', {
    title: 'My Data App Login',
    user: req.user
  });
});


// Login authentication
router.post('/login',
  passport.authenticate('local'),
  function(req, res) {
    res.redirect('/');
  }
);

// Logout
router.get('/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) {
      return next(err);
    }
    res.redirect('/');
  });
});

// Ping test
router.get('/ping', function(req, res) {
  res.status(200).send('pong!');
});

module.exports = router;
