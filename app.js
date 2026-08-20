require('dotenv').config();

const express = require('express');
const path = require('path');
const hbs = require('hbs');
const passport = require('passport');

require('./app_api/models/db');
require('./app_api/config/passport');

const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');
const apiRouter = require('./app_api/routes/index');

const app = express();

app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(path.join(__dirname, 'app_server', 'views', 'partials'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(passport.initialize());

// Parse incoming JSON and form data.
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Allow the Angular admin SPA to call the Express API.
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4200');
  res.header(
    'Access-Control-Allow-Headers',
    'Origin, X-Requested-With, Content-Type, Accept, Authorization'
  );
  res.header(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, DELETE, OPTIONS'
  );

  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

app.use('/', indexRouter);
app.use('/travel', travelRouter);
app.use('/api', apiRouter);

// Convert authentication failures into HTTP 401 responses.
app.use((err, req, res, next) => {
  if (err && err.name === 'UnauthorizedError') {
    return res.status(401).json({ message: `${err.name}: ${err.message}` });
  }
  return next(err);
});

app.listen(3000, () => {
  console.log('Server started on http://localhost:3000');
});

module.exports = app;
