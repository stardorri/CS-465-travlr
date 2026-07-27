const travel = async (req, res) => {
  const url = 'http://localhost:3000/api/trips';

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const trips = await response.json();

    res.render('travel', {
      title: 'Travlr Getaways',
      trips
    });
  } catch (err) {
    console.error('Unable to retrieve trips:', err);

    res.status(500).render('travel', {
      title: 'Travlr Getaways',
      trips: [],
      error: 'Unable to retrieve trip information.'
    });
  }
};

module.exports = {
  travel
};