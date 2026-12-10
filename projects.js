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
    slug: "carbon-canards",
    title: "Carbon Fibre Canards",
    cats: "Composites · Rocketry",
    where: "Purdue Space Program · Argonia Cup · 2026 – Present",
    desc: "Compression-moulded carbon fibre canards for a competition rocket.",
    overview: "I'm working with a team on the canards for Purdue Space Program's Argonia Cup rocket. We design them in Siemens NX, 3D-print our own moulds, form the parts from carbon fibre and epoxy, and test them to find out where they fail and how to make them stronger.",
    img: "images/canard-pair.jpg",
    cover: "images/canard-cover.jpg",
    specs: [
      { value: "Carbon / epoxy", label: "Material" },
      { value: "Compression", label: "Moulding process" },
      { value: "2-part printed", label: "Moulds" },
      { value: "In progress", label: "Status" },
    ],
    sections: [
      {
        heading: "The mission",
        text: "The Argonia Cup is a collegiate rocketry competition held each year near Argonia, Kansas. Teams fly high-power rockets on L-class motors, carry a golf ball payload and try to bring it back down as close as possible to a target on the ground. That means the rocket can't just go up and drift. It has to be controlled, and the canards are part of how it is controlled.",
      },
      {
        heading: "Why canards",
        text: "Canards are small fins mounted near the front of a rocket, ahead of its centre of gravity. The main fins at the back keep a rocket stable by pulling the nose back into the wind. Canards up front do the opposite job: a small deflection creates a force far from the centre of gravity, which gives a lot of turning moment from a small surface. That makes them a good way to control roll and steer the rocket. Each canard is an all-moving fin on its own shaft, so the whole surface turns rather than just a flap. The catch is that the shaft has to carry every bit of aerodynamic load into the rocket, so the part has to be stiff, light and very strong at the joint.",
      },
      {
        heading: "CAD and mould design",
        text: "We model each canard in Siemens NX as a single part: a thin swept fin with a cylindrical shaft running out from its root. From the part we design a two-part mould that is printed on a 3D printer. Each half carries one side of the cavity, and a ring of bolt holes around the edge lets the halves be clamped together, squeezing the layup to shape and pushing out extra resin. Designing the mould turned out to be as much work as designing the part: the halves have to line up, close evenly and release the cured part without damaging it.",
      },
      {
        heading: "Making the carbon fibre parts",
        text: "The canards are compression moulded. We wet out carbon fibre with epoxy and lay it into the mould halves by hand. Long continuous strands run down the shaft channel and fan out into the fin, where the loads are highest. Chopped fibre and a patch of woven cloth fill out the rest of the fin. Then the mould is bolted shut and left to cure under pressure. How the fibre is placed matters as much as how much there is. Chopped fibre fills complex shapes easily but is weaker, while continuous strands are strongest along their length. So the layup puts continuous fibre where the bending load runs and chopped fibre where it's needed to fill.",
      },
      {
        heading: "Finishing",
        text: "After demoulding, each part is trimmed and sanded with 220 grit to remove flash along the parting line and bring the edges back to the designed profile. A thin coat of epoxy applied with a foam brush seals the surface. The finished canards come out smooth, thin and noticeably stiffer than printed plastic of the same shape.",
      },
      {
        heading: "Stress testing",
        text: "The weakest point of an all-moving canard is the root of the shaft, where the fin meets the pivot. Every bit of lift on the fin becomes a bending moment there. Testing the parts until they fail shows whether a layup is good enough and where it gives way first. Each failure feeds back into the next part: how much continuous fibre the joint needs, how far it should run into the fin, and how to keep resin-rich voids out of that area.",
      },
    ],
    did: [
      "Modelled the canards and their two-part compression moulds in Siemens NX",
      "Printed the moulds and refined them for alignment, clamping and part release",
      "Laid up carbon fibre and epoxy by hand, placing continuous strands along the load path",
      "Demoulded, trimmed, sanded and sealed the finished parts",
      "Tested parts to failure to improve the layup at the shaft-to-fin joint",
      "Worked with teammates through design, layup and testing",
    ],
    skills: [
      { name: "Composite layup", detail: "Wetting out carbon fibre, controlling resin content and placing fibre along the load path." },
      { name: "Compression moulding", detail: "Designing and using clamped two-part moulds to form strong, accurate composite parts." },
      { name: "CAD in Siemens NX", detail: "Modelling a part and then designing the two-part mould that forms it." },
      { name: "Mould and tooling design", detail: "Turning a part into a mould: parting lines, alignment, clamping and release." },
      { name: "Structural thinking", detail: "Finding where loads concentrate, such as bending at the shaft root, and designing for it." },
      { name: "Testing and iteration", detail: "Breaking parts on purpose and using the way they fail to improve the next one." },
      { name: "Control surface aerodynamics", detail: "How canards create control moments, and the trade-off they make with stability." },
      { name: "Finishing composites", detail: "Trimming, sanding and sealing parts to their final profile." },
    ],
    tags: ["Carbon Fibre", "Epoxy", "Compression Moulding", "3D Printing", "Siemens NX", "Testing", "Teamwork"],
    gallery: [
      { src: "images/canard-molds-1.jpg", caption: "Carbon fibre and epoxy laid up in the 3D-printed mould halves" },
      { src: "images/canard-molds-2.jpg", caption: "Continuous strands run down the shaft and fan into the fin" },
      { src: "images/canard-in-hand.jpg", caption: "A finished canard: the fin and pivot shaft moulded as one part" },
      { src: "images/canard-pair.jpg", caption: "Canards being sanded and finished" },
    ],
    link: "",
  },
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
