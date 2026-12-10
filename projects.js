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
  Then bump the ?v= number on projects.js and styles.css in index.html and project.html.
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
  {
    slug: "homemade-telescope",
    title: "Homemade Refractor Telescope",
    cats: "Optics · Design & Build",
    where: "Gurgaon, India · Personal project",
    desc: "A low-cost PVC refractor that brought Jupiter and its moons into view.",
    overview: "I wanted to understand how a telescope actually works, so instead of buying one I designed and built my own. It's a Keplerian refractor with a 50 mm doublet objective and a 700 mm focal length in a PVC body. It has two interchangeable eyepieces and a sliding drawtube for focus, and with it I've seen Jupiter and its moon Ganymede.",
    img: "images/telescope-tripod.jpg",
    cover: "images/telescope-cover.jpg",
    specs: [
      { value: "50 mm", label: "Doublet objective" },
      { value: "700 mm", label: "Focal length (f/14)" },
      { value: "28× / 87.5×", label: "With 25 mm and 8 mm eyepieces" },
      { value: "PVC", label: "Body and drawtube" },
    ],
    sections: [
      {
        heading: "The goal",
        text: "I set out to build a telescope that could show Jupiter, Saturn, the Moon and the brighter deep-sky objects, using cheap parts I could actually get hold of. The requirements were affordable components, a target magnification of around 100–120×, interchangeable eyepieces, adjustable focus, and a body that was light but rigid. I compared refractor and reflector designs and chose a Keplerian refractor. It's simple to build, cheap and well suited to planets.",
      },
      {
        heading: "Choosing the optics",
        text: "I researched how aperture, focal length, magnification, light gathering and resolution trade off against each other, then compared lenses before buying. I chose a 50 mm doublet objective with a 700 mm focal length instead of a single lens like a magnifying glass. A doublet pairs two glasses so that different colours focus at nearly the same point, which cuts the coloured fringes, called chromatic aberration, that ruin planetary views. For eyepieces I picked a 25 mm for wide, bright views and an 8 mm for planetary detail.",
      },
      {
        heading: "Doing the maths first",
        text: "Before building anything I worked out what the optics would do. Magnification is the objective's focal length divided by the eyepiece's: 700 / 25 = 28× and 700 / 8 = 87.5×. The focal ratio is 700 / 50 = f/14. That slow ratio helps keep chromatic aberration down, which makes it good for planets. A useful rule of thumb caps magnification at about twice the aperture in millimetres, or roughly 100× here. So although I'd started out aiming for 120×, 87.5× was the realistic high-power setting for a 50 mm lens. I also checked the exit pupil, the width of the beam of light that reaches your eye: 1.79 mm with the 25 mm eyepiece and 0.57 mm with the 8 mm. That's why the low-power view is so much brighter.",
      },
      {
        heading: "CAD and mechanical design",
        text: "From the optics I worked out the physical dimensions: a main tube of about 650 mm, and a focusing assembly about 140 mm long that slides inside it with around 50 mm of travel, enough to cover both eyepieces and any manufacturing error. I modelled the assembly in CAD to catch fit and alignment problems before cutting anything. The key requirement was keeping the objective and eyepiece on one common optical axis while letting the drawtube slide smoothly. The design also had to hold the lenses securely, leave room for tolerances and stop stray light leaking in through gaps.",
      },
      {
        heading: "Materials and build",
        text: "PVC pipe made the structure cheap, stiff, easy to find and easy to cut. I compared pipe diameters, end caps, couplings and reducers, then used a large pipe for the main tube, a smaller pipe as the focusing drawtube, and reducers and couplings to step between diameters and hold the optics. The hardest part of the build was concentricity: the lenses had to stay centred on the same axis while the drawtube still moved freely.",
      },
      {
        heading: "Controlling stray light",
        text: "Bare PVC reflects light inside the tube, which washes out contrast and adds glare. The original design used internal baffles, rings that block light bouncing off the tube walls. Fitting several of them accurately inside a narrow PVC tube added a lot of complexity, though, and a badly sized baffle can block the image itself. So I weighed baffles against a simpler option, a blackened interior that absorbs stray light. Baffles control stray light better, but a black interior is faster, cheaper and less likely to go wrong. For a first build, simplicity won. I finished the outside with paint as well.",
      },
      {
        heading: "First light",
        text: "Testing starts with the 25 mm eyepiece on a distant object on land to find focus, then moves to the sky and the 8 mm eyepiece for higher power. Pointed at Jupiter, the telescope showed the planet's disc with its moon Ganymede alongside, captured in the photo on this page. A 50 mm refractor like this should also show the four Galilean moons, Saturn's rings, craters along the Moon's terminator, and bright deep-sky objects like the Orion Nebula and the Pleiades under dark skies.",
      },
    ],
    did: [
      "Compared telescope designs and chose a Keplerian refractor for cost and planetary performance",
      "Selected the optics after comparing lenses: a 50 mm f/14 doublet with 25 mm and 8 mm eyepieces",
      "Calculated magnification, focal ratio, maximum useful magnification and exit pupil before building",
      "Modelled the tube and sliding focuser in CAD, designing for alignment, tolerances and light leaks",
      "Sourced and cut the PVC parts, assembled the optics and painted the telescope",
      "Traded off internal baffles against a blackened interior for stray light control",
      "Observed Jupiter and its moon Ganymede through the finished telescope",
    ],
    skills: [
      { name: "Geometric optics", detail: "Focal length, aperture, magnification, focal ratio, exit pupil and chromatic aberration." },
      { name: "Engineering calculations", detail: "Using the maths to size the optics and the tube before building anything." },
      { name: "CAD and mechanical design", detail: "Designing an assembly around a precise optical axis, with a sliding focuser." },
      { name: "Material selection and sourcing", detail: "Comparing parts on cost, availability, stiffness and how easy they are to work." },
      { name: "Tolerancing and alignment", detail: "Keeping two lenses concentric across parts that have to slide." },
      { name: "Trade-off analysis", detail: "Weighing optical performance against complexity and cost, as with the baffles." },
      { name: "Fabrication and finishing", detail: "Cutting, assembling and painting a working instrument." },
    ],
    tags: ["Optics", "CAD", "PVC", "Astronomy", "Fabrication", "Cost Optimisation"],
    gallery: [
      { src: "images/telescope-jupiter.jpg", caption: "Jupiter and its moon Ganymede through the telescope" },
      { src: "images/telescope-tripod.jpg", caption: "The finished telescope on its tripod" },
      { src: "images/telescope-pvc-parts.jpg", caption: "The PVC tube, reducer and drawtube test-fitted" },
      { src: "images/telescope-painting.jpg", caption: "Painting the main tube and focuser" },
      { src: "images/telescope-eyepiece.jpg", caption: "Looking down the eyepiece" },
    ],
    link: "",
  },
];
