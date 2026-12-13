/*
  EVENTS: the "Recently attended" strip at the top of the home page. Newest first.

  Each event:
    date:   month and year, e.g. "Nov 2026"
    name:   event name
    host:   who ran it, and where
    note:   one line on what you took away
    link:   optional link, e.g. your LinkedIn post about it

  To add an event, copy one block to the top of the list and keep the commas.
  Then bump the ?v= number on events.js in index.html.
*/
window.EVENTS = [
  {
    date: "Nov 2026",
    name: "Founder Table Talk",
    host: "Amplify Purdue",
    note: "Shorten the supply chain and solve real problems: good engineering closes the distance between a solution and the person who needs it.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7529757348895145985/",
  },
  {
    date: "Oct 2026",
    name: "Y Combinator at Purdue",
    host: "TEDxPurdueU",
    note: "A fireside chat with YC General Partner Harshita Arora on how hardware and aerospace are finding their way into modern startups.",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7520668144860884992/",
  },
];
