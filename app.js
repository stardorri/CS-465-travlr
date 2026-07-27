const express = require('express');
const path = require('path');
const hbs = require('hbs');

require('./app_api/models/db');

const indexRouter = require('./app_server/routes/index');
const travelRouter = require('./app_server/routes/travel');
const apiRouter = require('./app_api/routes/index');

const app = express();

app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

hbs.registerPartials(
  path.join(__dirname, 'app_server', 'views', 'partials')
);

app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/travel', travelRouter);
app.use('/api', apiRouter);

app.listen(3000, () => {
  console.log('Server started on http://localhost:3000');
});

module.exports = app;