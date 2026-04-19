const express = require('express');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

const app = express();
const port = process.env.PORT || 3000;

const inventory = [
  {
    name: 'Hydraulic Pump Assembly',
    partNumber: 'HPA-3200-A',
    aircraft: 'Boeing 737',
    price: '$8,450'
  },
  {
    name: 'Avionics Cooling Fan',
    partNumber: 'ACF-221-9',
    aircraft: 'Airbus A320',
    price: '$1,980'
  },
  {
    name: 'Landing Gear Seal Kit',
    partNumber: 'LGS-440-K',
    aircraft: 'Cessna Citation',
    price: '$620'
  }
];

function Website({ parts }) {
  return React.createElement(
    'html',
    { lang: 'en' },
    React.createElement(
      'head',
      null,
      React.createElement('meta', { charSet: 'utf-8' }),
      React.createElement('meta', {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1'
      }),
      React.createElement('title', null, 'SkyParts Commercial'),
      React.createElement(
        'style',
        null,
        `body{font-family:Arial,sans-serif;margin:0;background:#f4f7fb;color:#16202a}
         header{background:#0b3d91;color:#fff;padding:2rem 1rem;text-align:center}
         main{max-width:960px;margin:0 auto;padding:2rem 1rem}
         .lead{font-size:1.05rem;line-height:1.5}
         .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:1rem;margin-top:1.5rem}
         .card{background:#fff;border-radius:10px;padding:1rem;box-shadow:0 2px 8px rgba(0,0,0,.08)}
         .card h3{margin:.2rem 0 .6rem}
         .card p{margin:.35rem 0}
         .contact{margin-top:2rem;padding:1rem;background:#fff;border-left:4px solid #0b3d91;border-radius:6px}
         footer{text-align:center;padding:1rem;color:#4c5968}`
      )
    ),
    React.createElement(
      'body',
      null,
      React.createElement(
        'header',
        null,
        React.createElement('h1', null, 'SkyParts Commercial'),
        React.createElement(
          'p',
          null,
          'Reliable Airplane Spare Parts for Commercial and Private Fleets'
        )
      ),
      React.createElement(
        'main',
        null,
        React.createElement(
          'p',
          { className: 'lead' },
          'Browse quality-assured components, traceable inventory, and rapid fulfillment for AOG and routine maintenance needs.'
        ),
        React.createElement(
          'section',
          { className: 'grid' },
          parts.map((part) =>
            React.createElement(
              'article',
              { className: 'card', key: part.partNumber },
              React.createElement('h3', null, part.name),
              React.createElement('p', null, React.createElement('strong', null, 'Part #:'), ' ', part.partNumber),
              React.createElement('p', null, React.createElement('strong', null, 'Aircraft:'), ' ', part.aircraft),
              React.createElement('p', null, React.createElement('strong', null, 'Price:'), ' ', part.price)
            )
          )
        ),
        React.createElement(
          'section',
          { className: 'contact' },
          React.createElement('h2', null, 'Request a Quote'),
          React.createElement('p', null, 'Email: sales@skyparts.example | Phone: +1 (800) 555-0147')
        )
      ),
      React.createElement('footer', null, '© ', new Date().getFullYear(), ' SkyParts Commercial')
    )
  );
}

app.get('/', (req, res) => {
  const html = renderToStaticMarkup(React.createElement(Website, { parts: inventory }));
  res.type('html').send(`<!doctype html>${html}`);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
