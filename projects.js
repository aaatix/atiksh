/*
  PROJECTS — used by both the home page cards and the project detail pages.

  Each project:
    slug:      short id used in the page link (project.html?p=slug). No spaces.
    title:     project name
    cats:      small caps line, e.g. "Aerodynamics · CFD"
    where:     place and dates
    desc:      one line shown on the card
    overview:  a paragraph for the pop-up and the top of the project page
    img:       card image in the images/ folder, e.g. "images/pikes-peak.jpg"
    cover:     optional wide image for the top of the project page (defaults to img)
    specs:     optional key numbers [{ value: "249 m", label: "Apogee" }]
    sections:  optional write-up [{ heading: "...", text: "..." }]
    did:       list of things you did (bullets on the project page)
    skills:    optional skills learned [{ name: "...", detail: "..." }]
    tags:      tools and skills
    gallery:   optional extra images [{ src: "images/x.jpg", caption: "..." }]
    link:      optional outside link, e.g. "https://wespot.in"

  To add a project, copy one block, change it, and keep the commas.
*/
window.PROJECTS = [
  {
    slug: "l0-rocket",
    title: "L0 Rocket",
    cats: "Rocketry · Design & Build",
    where: "Purdue Space Program · Fall 2026",
    desc: "A 3D-printed model rocket, from simulation to finished build.",
    overview: "My first rocket with the Purdue Space Program. I designed a 3D-printed PLA rocket for an Estes C6-5 motor, simulated it in OpenRocket, modelled it in Siemens NX, had it printed and assembled it to pass every PSP safety check.",
    img: "images/l0-rocket.jpg",
    cover: "images/l0-nx-model.jpg",
    specs: [
      { value: "249 m", label: "Simulated apogee" },
      { value: "76.5 m/s", label: "Max velocity (Mach 0.23)" },
      { value: "1.84 cal", label: "Stability margin" },
      { value: "87 g", label: "Liftoff mass" },
    ],
    sections: [
      {
        heading: "Design",
        text: "The rocket is 42.6 cm long with a 30 mm body. It has a parabolic nose cone to cut drag, a hollow 220 mm PLA body to keep weight down and three swept fins for stability. Inside are an 18 mm motor mount for the Estes C6-5, a 12-inch parachute on an elastic shock cord, and an Estes altimeter in its own compartment, shielded from the ejection charge, to record peak altitude. Two launch lugs guide it along a 1/8-inch launch rod.",
      },
      {
        heading: "Simulation",
        text: "In OpenRocket the design reaches about 249 m, peaking near 7 seconds after launch at a top speed of 76.5 m/s. The parachute deploys close to apogee and the rocket comes down at about 4.8 m/s, landing after roughly 60 seconds. The centre of pressure sits 5.5 cm behind the centre of gravity, a margin of 1.84 calibers, so the rocket should fly straight without being so overstable that it weathercocks into the wind.",
      },
      {
        heading: "Iterating on the design",
        text: "The first version didn't fit the printer. I shortened the body to fit the build volume while keeping room for the parachute, shock cord and altimeter, then tested different fin shapes, sweep angles and nose cone lengths in simulation to win back stability and altitude. I also moved components around to balance the weight. Every change had to work for aerodynamics, structure and printing at the same time.",
      },
      {
        heading: "Build and testing",
        text: "I exported the NX parts as STL files and had them printed in PLA at the Makerspace, with the nose cone and body as separate pieces. I left about 0.5 mm of diametral clearance on the nose cone shoulder so it seats without force, and opened the launch lug holes to 4 mm for the 1/8-inch rod. Because the clearances were worked out in CAD first, nothing needed a reprint. The finished rocket passed the PSP safety checklist: the parachute comes out without lifting the body, the motor is held mechanically rather than by friction, both lugs slide freely, the nose cone passes the fit tests, and both shock cord anchors held a 5 lb pull test.",
      },
    ],
    did: [
      "Designed the full rocket and simulated its flight in OpenRocket",
      "Modelled every part in Siemens NX for 3D printing",
      "Shortened the body and reworked the fins and nose cone to fit the printer without losing stability",
      "Set print tolerances for the nose cone fit and the launch lugs",
      "Assembled the rocket and verified it against the PSP safety checklist, including 5 lb pull tests",
    ],
    skills: [
      { name: "Flight simulation", detail: "Building a rocket in OpenRocket, reading apogee, velocity and acceleration curves, and using them to compare designs." },
      { name: "Stability analysis", detail: "Placing the centre of gravity and centre of pressure and tuning fins to reach a stable margin." },
      { name: "CAD in Siemens NX", detail: "Modelling a multi-part assembly and exporting it as STL files ready to print." },
      { name: "Design for manufacturing", detail: "Designing around a printer's build volume, PLA's limits and real-world tolerances." },
      { name: "Recovery systems", detail: "Sizing the parachute, shock cord and anchor points for a safe descent." },
      { name: "Testing and verification", detail: "Checking a build against a written safety standard with fit tests and pull tests." },
    ],
    tags: ["OpenRocket", "Siemens NX", "3D Printing", "PLA", "Aerodynamics", "Stability Analysis"],
    gallery: [
      { src: "images/l0-openrocket.jpg", caption: "OpenRocket design: 1.84 caliber stability, CG and CP marked" },
      { src: "images/l0-flight-sim.jpg", caption: "Simulated flight: altitude, velocity and acceleration over time" },
      { src: "images/l0-rocket.jpg", caption: "The finished rocket on the right" },
      { src: "images/l0-finished.jpg", caption: "Printed and assembled in PLA" },
    ],
    link: "",
  },
];
