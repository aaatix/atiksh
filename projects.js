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
    gallery:   optional extra images at the end [{ src, caption }]; prefer figs in sections
    sections can carry figs: [{ src, caption, wide }] shown under that section's text
    link:      optional outside link, e.g. "https://wespot.in"

  To add a project, copy one block, change it, and keep the commas.
  Then bump the ?v= number on projects.js and styles.css in index.html and project.html.
*/
window.PROJECTS = [
  {
    slug: "pikes-peak",
    title: "Pikes Peak Race Car Aero",
    cats: "Aerodynamics · CFD",
    where: "Purdue VIP · 2026 – Present",
    desc: "CFD aerodynamics for a Pikes Peak hill-climb race car.",
    overview: "I'm part of a Purdue Vertically Integrated Projects team working on the aerodynamics of a Pikes Peak hill-climb race car. We build on the team's existing vehicle models in SolidWorks and use CFD in Simcenter STAR-CCM+ to make the car faster than the current baseline. To learn the workflow, our team of five first ran a full CFD study of a Formula E car, from geometry and meshing through to a force breakdown for every component.",
    img: "images/pikes-card.jpg",
    cover: "images/pikes-cover-pressure.jpg",
    specs: [
      { value: "0.73", label: "Drag coefficient, Formula E study" },
      { value: "≈ 230 N", label: "Drag at 20 m/s" },
      { value: "3.1 M", label: "Cells, half-car mesh" },
      { value: "55 %", label: "Of drag from the wheels" },
    ],
    sections: [
      {
        heading: "Why Pikes Peak is an aero problem",
        text: "The Pikes Peak International Hill Climb runs 12.42 miles up a Colorado mountain through 156 turns and finishes above 14,000 ft. Up there the air is roughly a third thinner than at sea level. Aerodynamic force scales directly with air density, F = ½ρv²AC, so every wing and floor makes much less downforce near the summit than it does at the start line. That's why Pikes Peak cars carry such huge aero packages. The car has to produce enough grip in thin air without paying too much in drag, across a course that mixes slow hairpins with fast sweepers.",
      },
      {
        heading: "Learning the workflow: a Formula E study",
        text: "Before changing a real car, our team of five ran a complete CFD study of a Formula E car in STAR-CCM+. In Formula E energy is the limit, since every team gets a fixed amount of battery energy, so each newton of drag is energy that can't go into lap time. Downforce adds cornering grip, but the surfaces that make it usually bring drag with them. Our objectives were to measure overall drag and downforce at 20 m/s, break the forces down by component, visualise pressure and velocity to explain the numbers, and identify improvements.",
      },
      {
        heading: "Geometry, domain and mesh",
        text: "We split the car into parts (body, front and rear wings, tyres, rims, halo) so STAR-CCM+ could report the force on each one. Only half the car was modelled: a symmetry plane at the centreline halves the cell count, which is valid because the car runs straight with no yaw. The mesh is trimmed hexahedral, about 3.1 million cells for the half car, with a 20 mm base size and surface cells from 2 to 20 mm. Cells shrink near the car, where the flow changes fastest, and grow far away to keep the cost down. With no prism layers, the thin boundary layer on the surface is handled by wall functions rather than resolved.",
        figs: [
          { src: "images/pikes-fe-geometry.jpg", caption: "Formula E car geometry, split by component" },
          { src: "images/pikes-fe-mesh.jpg", caption: "Symmetry-plane mesh, refined towards the car surface" },
        ],
      },
      {
        heading: "Physics setup",
        text: "At 20 m/s air is effectively incompressible, so we ran a steady, 3D, incompressible RANS simulation with the segregated flow solver. RANS solves the time-averaged flow. For turbulence we used the SST k-ω model, a common choice for car aerodynamics because it handles both the flow near walls and the separated wakes behind the wheels. Boundary conditions were a 20 m/s velocity inlet, a pressure outlet, a slip-wall ground and the symmetry plane. Before trusting any number we checked convergence. Over about 1,250 iterations the residuals fell two to three orders of magnitude and levelled off, and the drag coefficient held steady at 0.73 from around iteration 150.",
      },
      {
        heading: "What we found",
        text: "The car's drag coefficient is 0.73, about 230 N at 20 m/s, and it is essentially lift-neutral: CL ≈ 0 ± 0.02. Breaking the forces down showed why. The floor does almost all the useful work. The plank and diffuser together make +0.79 of downforce coefficient for very little drag, because air speeds up under the car and its pressure drops. The body (−0.31) and wheels (−0.41) give nearly all of that back as lift, because air speeding over their curved tops lowers the pressure above them. The exposed wheels cause about 55 % of the total drag: they're blunt shapes that leave big wakes. Most surprising of all, the front wing makes slight lift. The pressure plots show high pressure on its underside, the opposite of what a wing should do.",
        figs: [
          { src: "images/pikes-fe-downforce.jpg", caption: "Where the downforce comes from: the floor works, the body and wheels give it back", wide: true },
          { src: "images/pikes-fe-drag.jpg", caption: "Where the drag comes from: wheels make about 55 %", wide: true },
          { src: "images/pikes-fe-pressure-under.jpg", caption: "Underside pressure: suction under the floor, strongest at the diffuser", wide: true },
        ],
      },
      {
        heading: "Limitations and next steps",
        text: "Just as important as the results is knowing where they could be wrong. The velocity field showed the wake still reaching the outlet, so the domain was too short behind the car, which can affect drag. The next iteration needs a larger domain, prism layers and finer cells under the floor where most downforce is made, a moving ground with rotating wheels, a mesh-independence study, and race-representative speeds and yaw angles. Those same lessons carry straight into the Pikes Peak car. Our goal there is a CFD-tested aero design that beats the current baseline in the thin air at the top of the mountain.",
        figs: [
          { src: "images/pikes-fe-velocity.jpg", caption: "Velocity on the symmetry plane, showing the long low-speed wake" },
        ],
      },
    ],
    did: [
      "Built a CFD model of a Formula E car in Simcenter STAR-CCM+ with a team of five",
      "Split the geometry by component and set up a half-car domain with a symmetry plane",
      "Generated a 3.1-million-cell trimmed hexahedral mesh and checked cell quality",
      "Set up a steady RANS simulation with SST k-ω turbulence and checked convergence",
      "Broke drag and downforce down by component and explained them with pressure and velocity plots",
      "Identified the model's limitations and planned the next simulation iteration",
      "Applying the workflow to the team's Pikes Peak vehicle models in SolidWorks",
    ],
    skills: [
      { name: "CFD in STAR-CCM+", detail: "Full workflow: geometry prep, meshing, physics setup, solving and post-processing." },
      { name: "Meshing", detail: "Trimmed hex meshes, refinement zones, wall functions vs. prism layers, and cell quality." },
      { name: "Turbulence modelling", detail: "RANS and SST k-ω, and why they suit car aerodynamics." },
      { name: "Reading results critically", detail: "Convergence checks, error bars on noisy forces, and spotting a too-short domain." },
      { name: "Race car aerodynamics", detail: "Floors and diffusers, wing lift vs. downforce, and wheel wakes." },
      { name: "Aero at altitude", detail: "How thin air at Pikes Peak cuts downforce, and what that means for design." },
      { name: "Team engineering", detail: "Splitting a simulation study across five people and presenting the findings." },
    ],
    tags: ["STAR-CCM+", "CFD", "SolidWorks", "RANS", "SST k-ω", "Aerodynamics", "Teamwork"],
    gallery: [],
    link: "",
  },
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
        figs: [
          { src: "images/canard-in-hand.jpg", caption: "A finished canard: the fin and pivot shaft moulded as one part" },
        ],
      },
      {
        heading: "CAD and mould design",
        text: "We model each canard in Siemens NX as a single part: a thin swept fin with a cylindrical shaft running out from its root. From the part we design a two-part mould that is printed on a 3D printer. Each half carries one side of the cavity, and a ring of bolt holes around the edge lets the halves be clamped together, squeezing the layup to shape and pushing out extra resin. Designing the mould turned out to be as much work as designing the part: the halves have to line up, close evenly and release the cured part without damaging it.",
        figs: [
          { src: "images/canard-molds-1.jpg", caption: "Carbon fibre and epoxy laid up in the 3D-printed mould halves" },
        ],
      },
      {
        heading: "Making the carbon fibre parts",
        text: "The canards are compression moulded. We wet out carbon fibre with epoxy and lay it into the mould halves by hand. Long continuous strands run down the shaft channel and fan out into the fin, where the loads are highest. Chopped fibre and a patch of woven cloth fill out the rest of the fin. Then the mould is bolted shut and left to cure under pressure. How the fibre is placed matters as much as how much there is. Chopped fibre fills complex shapes easily but is weaker, while continuous strands are strongest along their length. So the layup puts continuous fibre where the bending load runs and chopped fibre where it's needed to fill.",
        figs: [
          { src: "images/canard-molds-2.jpg", caption: "Continuous strands run down the shaft and fan into the fin" },
        ],
      },
      {
        heading: "Finishing",
        text: "After demoulding, each part is trimmed and sanded with 220 grit to remove flash along the parting line and bring the edges back to the designed profile. A thin coat of epoxy applied with a foam brush seals the surface. The finished canards come out smooth, thin and noticeably stiffer than printed plastic of the same shape.",
        figs: [
          { src: "images/canard-pair.jpg", caption: "Canards being sanded and finished" },
        ],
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
    gallery: [],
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
        figs: [
          { src: "images/l0-openrocket.jpg", caption: "OpenRocket design: 1.84 caliber stability, CG and CP marked" },
        ],
      },
      {
        heading: "Simulation",
        text: "In OpenRocket the design reaches about 249 m, peaking near 7 seconds after launch at a top speed of 76.5 m/s. The parachute deploys close to apogee and the rocket comes down at about 4.8 m/s, landing after roughly 60 seconds. The centre of pressure sits 5.5 cm behind the centre of gravity, a margin of 1.84 calibers, so the rocket should fly straight without being so overstable that it weathercocks into the wind.",
        figs: [
          { src: "images/l0-flight-sim.jpg", caption: "Simulated flight: altitude, velocity and acceleration over time" },
        ],
      },
      {
        heading: "Iterating on the design",
        text: "The first version didn't fit the printer. I shortened the body to fit the build volume while keeping room for the parachute, shock cord and altimeter, then tested different fin shapes, sweep angles and nose cone lengths in simulation to win back stability and altitude. I also moved components around to balance the weight. Every change had to work for aerodynamics, structure and printing at the same time.",
      },
      {
        heading: "Build and testing",
        text: "I exported the NX parts as STL files and had them printed in PLA at the Makerspace, with the nose cone and body as separate pieces. I left about 0.5 mm of diametral clearance on the nose cone shoulder so it seats without force, and opened the launch lug holes to 4 mm for the 1/8-inch rod. Because the clearances were worked out in CAD first, nothing needed a reprint. The finished rocket passed the PSP safety checklist: the parachute comes out without lifting the body, the motor is held mechanically rather than by friction, both lugs slide freely, the nose cone passes the fit tests, and both shock cord anchors held a 5 lb pull test.",
        figs: [
          { src: "images/l0-finished.jpg", caption: "Printed and assembled in PLA" },
          { src: "images/l0-rocket.jpg", caption: "The finished rocket on the right" },
        ],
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
    gallery: [],
    link: "",
  },
  {
    slug: "rocket-trajectory-simulator",
    title: "Rocket Trajectory Simulator",
    cats: "Simulation · MATLAB",
    where: "Purdue ENGR 133 · Fall 2026",
    desc: "A MATLAB program that predicts a model rocket's flight before launch.",
    overview: "Some of my model rocket launches failed because of things I didn't plan for, like wind pushing a rocket off course. So I built a MATLAB simulator that predicts the whole flight before launch. You enter the rocket's specs, the launch conditions and a real motor's thrust curve. It steps through the flight 100 times a second and tells you how high the rocket goes, how fast it lands and how far the wind carries it.",
    img: "images/rocketsim-flight-path.jpg",
    cover: "images/rocketsim-cover.jpg",
    specs: [
      { value: "233.7 m", label: "Predicted apogee, example run" },
      { value: "0.01 s", label: "Time step" },
      { value: "8.82 N·s", label: "C6 impulse, matches published 8.8" },
      { value: "7", label: "User-defined functions" },
    ],
    sections: [
      {
        heading: "Why build it",
        text: "Before every launch a flyer wants three answers. How high will it go? Is the parachute big enough to land without damage? How far will the wind carry it? These are hard to work out by hand because none of the forces stay constant. The motor's thrust spikes and then settles, the rocket gets lighter as propellant burns, drag grows with the square of speed, and wind pushes the rocket sideways once the parachute opens. Teams like the Purdue Space Program run tools like OpenRocket before launches, and I wanted to understand what those tools are actually doing. This is also the first step toward a project I'd love to build: a full spaceflight simulator that builds a rocket from CAD and pulls live weather for the launch site.",
      },
      {
        heading: "The physics",
        text: "At every time step the program applies Newton's second law. The net force is thrust plus drag plus gravity. Thrust acts along the rocket's heading. Drag acts opposite to the rocket's motion relative to the air: F = −½ρC_DA|v_rel|v_rel, where v_rel is the rocket's velocity minus the wind. The program turns force into acceleration with a = F/m, then updates the velocity and position with a semi-implicit Euler step: v ← v + aΔt, then x ← x + vΔt, with Δt = 0.01 s. To keep the model tractable it assumes a 2D flight, sea-level air density, constant drag coefficients, mass that drops linearly during the burn, a parachute that opens instantly at apogee, and constant horizontal wind.",
        figs: [
          { src: "images/rocketsim-forces.jpg", caption: "The forces acting at every time step: thrust, drag and gravity, with the rocket turned into the oncoming air" },
        ],
      },
      {
        heading: "Real motor data",
        text: "Instead of assuming one average thrust, the simulator reads a motor's measured thrust curve from a CSV file with readtable. It then uses interp1 to find the thrust at every 0.01 s step from the roughly 25 data points. That matters because real motors don't push evenly: the Estes C6 spikes to 14.1 N, then settles near 4.5 N for the rest of its 1.86 s burn. As a check, trapz integrates the area under the curve to get the total impulse, 8.82 N·s, which matches the published 8.8 N·s. Switching motors is just a different file downloaded from ThrustCurve.org.",
      },
      {
        heading: "Inside each time step",
        text: "Every 0.01 s the simulator updates the mass as propellant burns off and finds the airspeed by subtracting the wind. It then sets the heading: along the launch angle while the rocket is still on its 1 m rail, and into the oncoming air once it clears it. That second rule is what makes a real rocket turn into the wind, known as weathercocking. Next it picks the flight phase (burn, coast or parachute descent) and adds up the forces for that phase. It holds the rocket on the pad until thrust beats gravity, so it can't sink into the ground at the start, and it stops the moment the rocket lands.",
      },
      {
        heading: "Program structure",
        text: "The program is a main script that calls seven user-defined functions. They get and validate the inputs, load the thrust curve, compute drag, run the simulation, print a summary, plot the flight and save a results file. Every input is read as text and checked, so typing letters, an out-of-range value, a missing file or a motor too weak to lift the rocket gives a clear error and asks again instead of crashing. Each run saves its own numbered results file, and an outer loop lets you compare as many designs, parachutes or wind conditions as you want.",
        figs: [
          { src: "images/rocketsim-flowchart.jpg", caption: "Flowchart of the main program: double boxes are the user-defined functions" },
        ],
      },
      {
        heading: "Results",
        text: "For the example rocket, 100 g with an Estes C6, a 0.45 m parachute, an 85° launch and 3 m/s of wind, the simulator predicts an apogee of 233.7 m (767 ft) at 7.30 s. Top speed is 68.5 m/s, right at motor burnout. The rocket comes down after 93.5 s, landing 217.7 m from the pad at 4.0 m/s, which the recovery check flags as safe. The flight path shows weathercocking clearly: the rocket turns into the wind on the way up and reaches apogee about 40 m upwind of the pad before the parachute drifts it back downwind.",
        figs: [
          { src: "images/rocketsim-matlab-plots.jpg", caption: "MATLAB output for the example run: flight path by phase, altitude, speed and the C6 thrust curve", wide: true },
        ],
      },
      {
        heading: "What changes the flight",
        text: "Changing one input at a time showed which variables matter. Adding just 50 g cuts the apogee by more than half, from 234 m to 113 m, because the C6 only sustains about 4.5 N after its spike. Wind dominates recovery: with no wind the rocket lands 56 m away, while in 8 m/s wind it lands 390 m away, and the apogee drops to 182 m because the rocket tilts into the wind and spends energy moving sideways. A smaller parachute cuts drift but lands harder. A perfectly vertical launch actually lands 60 m closer, because the rocket turns further into the wind on the way up. Drag itself costs a lot: with almost no drag the same rocket would reach 357 m instead of 234 m, about 35 % higher.",
        figs: [
          { src: "images/rocketsim-sensitivity.jpg", caption: "Max altitude and landing distance when one input is changed at a time", wide: true },
        ],
      },
      {
        heading: "Limitations and next steps",
        text: "The recovery check uses the total landing speed, which includes sideways drift, so strong wind can flag a parachute as too small even when the vertical descent rate is fine. The next version would open the parachute on the motor's real ejection delay instead of exactly at apogee, model thinner air at altitude, and add a 3D animated flight. Further out is the full spaceflight simulator, with CAD-built rockets and live launch-site weather.",
      },
    ],
    did: [
      "Built a model rocket flight simulator in MATLAB, from the physics model to plots and saved results",
      "Modelled thrust, drag, gravity, changing mass, wind and weathercocking with a 0.01 s time step",
      "Used readtable, interp1 and trapz to fly real motor thrust curves and check total impulse",
      "Structured the program into seven user-defined functions with full input validation",
      "Ran one-variable-at-a-time studies on mass, wind, parachute size and launch angle",
      "Documented it with flowcharts, a user manual and a presentation",
    ],
    skills: [
      { name: "Numerical simulation", detail: "Turning Newton's second law into a time-stepping solver, and choosing a sensible time step." },
      { name: "MATLAB programming", detail: "Structs, preallocated arrays, loops, local and separate-file functions, and file I/O." },
      { name: "Working with real data", detail: "Reading measured thrust curves, interpolating them, and checking them against published values." },
      { name: "Flight dynamics", detail: "Drag, changing mass, weathercocking, and the burn, coast and descent phases." },
      { name: "Robust input handling", detail: "Validating every input so the program explains errors instead of crashing." },
      { name: "Sensitivity analysis", detail: "Changing one variable at a time to see what really drives a design." },
      { name: "Technical documentation", detail: "Flowcharts, a user manual and a report others can follow." },
    ],
    tags: ["MATLAB", "Numerical Methods", "Simulation", "Flight Dynamics", "Data Analysis", "Rocketry"],
    gallery: [],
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
        figs: [
          { src: "images/telescope-eyepiece.jpg", caption: "Looking down the eyepiece" },
        ],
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
        figs: [
          { src: "images/telescope-pvc-parts.jpg", caption: "The PVC tube, reducer and drawtube test-fitted" },
        ],
      },
      {
        heading: "Controlling stray light",
        text: "Bare PVC reflects light inside the tube, which washes out contrast and adds glare. The original design used internal baffles, rings that block light bouncing off the tube walls. Fitting several of them accurately inside a narrow PVC tube added a lot of complexity, though, and a badly sized baffle can block the image itself. So I weighed baffles against a simpler option, a blackened interior that absorbs stray light. Baffles control stray light better, but a black interior is faster, cheaper and less likely to go wrong. For a first build, simplicity won. I finished the outside with paint as well.",
        figs: [
          { src: "images/telescope-painting.jpg", caption: "Painting the main tube and focuser" },
        ],
      },
      {
        heading: "First light",
        text: "Testing starts with the 25 mm eyepiece on a distant object on land to find focus, then moves to the sky and the 8 mm eyepiece for higher power. Pointed at Jupiter, the telescope showed the planet's disc with its moon Ganymede alongside, captured in the photo on this page. A 50 mm refractor like this should also show the four Galilean moons, Saturn's rings, craters along the Moon's terminator, and bright deep-sky objects like the Orion Nebula and the Pleiades under dark skies.",
        figs: [
          { src: "images/telescope-jupiter.jpg", caption: "Jupiter and its moon Ganymede through the telescope" },
          { src: "images/telescope-tripod.jpg", caption: "The finished telescope on its tripod" },
        ],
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
    gallery: [],
    link: "",
  },
  {
    slug: "solenoid-engine",
    title: "Solenoid Engine",
    cats: "Research · Electromagnetism",
    where: "IB Physics Extended Essay · Gurgaon, India",
    desc: "Does more voltage make an electromagnetic engine run faster?",
    overview: "For my IB Physics Extended Essay I built a small solenoid engine, a coil that drives a magnet back and forth with alternating current, and designed an experiment around it. My research question: how does changing the AC voltage from 2 to 10 V affect how fast the engine oscillates, with the magnet kept the same?",
    img: "images/solenoid-card.jpg",
    cover: "images/solenoid-cover.jpg",
    specs: [
      { value: "2 – 10 V", label: "AC input range" },
      { value: "5 × 5", label: "Voltages × repeat trials" },
      { value: "10 s", label: "Counting window per trial" },
      { value: "NdFeB", label: "Neodymium magnet" },
    ],
    sections: [
      {
        heading: "Why solenoids",
        text: "A solenoid turns electrical energy into straight-line motion with no combustion. Current through a coil makes a magnetic field, and that field pushes or pulls on a magnet or a piece of iron. The same principle drives fuel injectors, valves, pumps and industrial positioning systems. I wanted to see how well a simple physics model could describe a real actuator, and whether the electrical input could be used to control the mechanical motion.",
      },
      {
        heading: "Building the engine",
        text: "The engine is a coil of enamelled copper wire wound around a non-magnetic tube that guides a neodymium magnet on a shaft. When alternating current flows, the coil's field flips direction many times a second, pushing and pulling the magnet so it shuttles back and forth. Power comes from a low-voltage step-down transformer with fixed taps from 2 V upward, current-limited to 2 A, so the voltage can be changed in clean steps without ever connecting the coil to mains.",
        figs: [
          { src: "images/solenoid-engine.jpg", caption: "The solenoid engine: copper coil, guide tube and magnet on a shaft" },
        ],
      },
      {
        heading: "The physics",
        text: "For a long coil the field is B = μ₀(N/ℓ)I, so it scales with the current. With alternating current the coil acts as both a resistor and an inductor. The current is the voltage divided by the impedance, Z = √(R² + (ωL)²), and it lags behind the voltage. A permanent magnet feels a force where the field changes across space: F = m(∂B/∂x). So at a fixed position, more voltage means more current, a stronger field and more force.",
      },
      {
        heading: "The interesting part",
        text: "More force doesn't automatically mean faster motion. In an ideal driven oscillator, m·ẍ + c·ẋ + kx = F₀cos(ωt), extra force raises the amplitude while the frequency stays locked to the supply. A real engine isn't ideal, though. Friction, missed cycles, impacts at the ends of the stroke and non-linear magnetic forces can all make the observed cycle rate depend on voltage. So my hypothesis was conditional: higher voltage may raise the cycle rate by overcoming friction and cutting missed strokes, until the motion syncs with the supply. A simple constant-force model predicts that frequency grows with √V for a permanent magnet, or with V for an iron armature. Telling those apart needs data on displacement and supply frequency.",
      },
      {
        heading: "Method",
        text: "The independent variable is the RMS voltage at 2, 4, 6, 8 and 10 V. The dependent variable is the number of complete oscillations in ten seconds, converted to hertz. Everything else stays fixed: supply frequency, coil geometry, magnet and orientation, alignment and timing window. Each voltage is run five times, with video used to count cycles. The coil is allowed to cool between runs because its resistance rises with temperature. Safety came first: insulated leads, a current-limited supply, a mechanical stop to keep the magnet in, and a watch on coil temperature.",
        figs: [
          { src: "images/solenoid-transformer.jpg", caption: "Step-down transformer used to set the AC voltage" },
        ],
      },
      {
        heading: "Uncertainty and analysis",
        text: "Each frequency gets a combined uncertainty. The spread across repeat trials gives a standard error, timing and counting errors are added in quadrature, and I made sure the same effect isn't counted twice. Frequency is then plotted against voltage with error bars, and the fit is checked through its residuals rather than R² alone: a high R² doesn't prove the relationship is linear or that the force model is right.",
      },
      {
        heading: "Evaluation",
        text: "The main error sources I identified were vibration, changing friction, supply fluctuations, ambiguous cycle boundaries, and coil heating that drifts with run order. To improve the experiment I proposed a low-friction guide, randomised voltage order, automated optical counting, and measuring current, supply frequency and displacement together. A natural extension is a frequency sweep at constant current. That would show directly whether the engine follows the drive, skips cycles or resonates, which is exactly what matters when designing a real actuator.",
      },
    ],
    did: [
      "Built a working solenoid engine from a copper coil, a guide tube and a neodymium magnet",
      "Framed a research question and hypothesis linking AC voltage to oscillation frequency",
      "Derived the theory from coil field and AC impedance to magnet force and driven-oscillator dynamics",
      "Designed a controlled experiment: 5 voltages, 5 repeat trials each, video-based cycle counting",
      "Built a full uncertainty analysis, combining repeat scatter, timing and counting errors",
      "Evaluated errors and limitations and proposed improvements and a frequency-sweep extension",
    ],
    skills: [
      { name: "Electromagnetism", detail: "Solenoid fields, AC impedance and phase lag, and the forces on a magnet in a varying field." },
      { name: "Oscillations and dynamics", detail: "Driven damped oscillators, resonance, and why force changes amplitude but not frequency." },
      { name: "Experimental design", detail: "Choosing variables and controls, repeating trials and planning around heating and drift." },
      { name: "Uncertainty analysis", detail: "Standard error, combining uncertainties in quadrature and avoiding double counting." },
      { name: "Data analysis", detail: "Least-squares fits, residuals, and knowing what R² does and doesn't prove." },
      { name: "Scientific writing", detail: "Writing an extended research essay with theory, method and critical evaluation." },
      { name: "Electrical safety", detail: "Working safely with current-limited low-voltage AC supplies and hot coils." },
    ],
    tags: ["Physics", "Electromagnetism", "Experimental Design", "Uncertainty Analysis", "Data Analysis", "Research"],
    gallery: [],
    link: "",
  },
  {
    slug: "bamboo-boat",
    title: "Bamboo Remediation Boat",
    cats: "Robotics · Sustainability",
    where: "Gurgaon, India · School team project",
    desc: "A Bluetooth-controlled bamboo boat built to clean polluted water.",
    overview: "Our team set out to build a small, remote-controlled boat that could go where cleaning polluted water by hand is unsafe. The hull is bamboo, an Arduino steers and drives it over Bluetooth from a phone, and it's designed to carry a PLA–biochar filter that captures dissolved heavy metals as it moves.",
    img: "images/boat-card.jpg",
    cover: "images/boat-cover.jpg",
    specs: [
      { value: "Arduino Nano", label: "Controller" },
      { value: "HC-05", label: "Bluetooth link to a phone" },
      { value: "ESC + servo", label: "Throttle and rudder" },
      { value: "Bamboo", label: "Hull and flotation" },
    ],
    sections: [
      {
        heading: "The problem",
        text: "Oil spills and industrial wastewater leave more than oil behind. They also carry dissolved heavy metals like lead, cadmium, chromium, and the nickel and vanadium found in crude oil. These are hard to see, toxic and slow to clear, and cleaning them up often means people working in contaminated water. We wanted a cheap, sustainable vehicle that could be driven into a contaminated area remotely and do some of that work.",
      },
      {
        heading: "Capturing metals with biochar",
        text: "The filter material is a composite of biochar and PLA. Biochar is a porous, carbon-rich material made by heating biomass such as farm waste or bamboo with very little oxygen. PLA is a plant-based plastic that binds it into a shape that can be made into a filter. Biochar removes metals by adsorption: ions stick to its huge internal surface through electrostatic attraction, ion exchange and bonding to surface chemical groups, rather than soaking into the material. The key design trap is letting the PLA coat the biochar completely, which seals off the surfaces that do the work. Oil can also clog the pores, so the concept keeps oil collection and metal filtering as separate stages.",
      },
      {
        heading: "Designing the hull",
        text: "The hull went through careful design before anything was cut. I started with hand sketches of the frame, working out how the bamboo members would join and carry the deck, then modelled the hull in CAD. The final design is a raft of six bamboo stalks laid side by side, with the propeller at the stern. Modelling it first let us check proportions, where the electronics and filter would sit, and how wide the hull needed to be to stay stable, all before committing to real bamboo.",
        figs: [
          { src: "images/boat-hull-cad.jpg", caption: "CAD model of the hull: six bamboo stalks with the propeller at the stern" },
          { src: "images/boat-sketch-1.jpg", caption: "Early hand sketch of the hull frame" },
          { src: "images/boat-sketch-2.jpg", caption: "Working out the frame joints on paper" },
        ],
      },
      {
        heading: "Hull, buoyancy and stability",
        text: "Bamboo is light, hollow, renewable and strong for its weight, which makes it a natural float. The boat floats when the weight of water it displaces equals its own weight, F = ρgV, so the hull needs spare buoyancy for the electronics, battery, filter and anything it collects. For stability, heavy parts like the battery sit low and centred, and a wide hull resists rolling by keeping the centre of buoyancy moving outward as it tilts. Bamboo also needs sealing, or it soaks up water and breaks down.",
      },
      {
        heading: "Electronics and control",
        text: "An HC-05 Bluetooth module receives commands from a phone and passes them to an Arduino Nano over a serial link. The Arduino sends a throttle signal to a brushed ESC, which switches battery power to a DC motor driving the propeller, and drives an SG90 servo that turns the rudder to steer. The ESC controls speed with pulse-width modulation, switching the supply on and off thousands of times a second. The fraction of time it's on sets the average voltage the motor sees. Bluetooth runs at 2.4 GHz, a wavelength of about 12.5 cm, and water absorbs it strongly, so the module has to sit well above the waterline.",
        figs: [
          { src: "images/boat-bench-test.jpg", caption: "Bench-testing the Arduino, ESC and rudder servo" },
        ],
      },
      {
        heading: "The physics of moving through water",
        text: "Drag in water grows with the square of speed, F = ½ρC_DAv², so doubling the speed roughly quadruples the resistance, and the power needed, P = Fv, rises even faster. For a remediation boat, going slowly has an extra advantage: the water spends longer in contact with the filter. At steady speed the propeller's thrust exactly balances drag. On the motor side, torque rises with current and back-EMF rises with speed, which sets how hard the battery is worked.",
      },
      {
        heading: "Building it",
        text: "We bench-tested the electronics first: the Arduino, Bluetooth module, ESC, motor and a servo with a test rudder on a breadboard. We soldered the motor leads ourselves, then built a first hull from taped tubes with the electronics, a switch and a propeller mounted on top. The final hull follows the CAD model, with bamboo stalks lashed together. Building it showed us how much a real system adds beyond the concept: wiring that comes loose, waterproofing, weight balance, and keeping the antenna clear.",
        figs: [
          { src: "images/boat-prototype.jpg", caption: "Prototype hull with the Arduino, Bluetooth module, switch and propeller" },
          { src: "images/boat-bamboo-build.jpg", caption: "Lashing the bamboo hull together while wiring the electronics" },
          { src: "images/boat-soldering.jpg", caption: "Soldering the leads onto the drive motor" },
        ],
      },
      {
        heading: "How it would be tested",
        text: "Metal removal is measured as R = (C₀ − C)/C₀, comparing concentrations before and after treatment, and the filter's capacity as the mass of metal captured per gram of adsorbent. Cheap pH and conductivity sensors can't identify individual metals, so proper verification needs lab analysis such as AAS or ICP-MS. That's the next step before any claims about how well it cleans. The boat's own performance is measured in speed, payload, battery time and Bluetooth range. The main limits are short Bluetooth range, filter saturation, and the fact that brushed motors aren't safe around petroleum vapour, so early testing belongs in controlled water.",
      },
    ],
    did: [
      "Developed the concept with my team: a bamboo boat carrying a PLA–biochar filter for heavy metals",
      "Researched how biochar adsorbs metal ions and how the composite has to be designed to keep it working",
      "Wired and programmed the Arduino, HC-05 Bluetooth module, brushed ESC, DC motor and steering servo",
      "Soldered the motor and bench-tested the control system from a phone",
      "Sketched and modelled the bamboo hull in CAD before building it",
      "Built a prototype hull and the bamboo hull, working through buoyancy, balance and waterproofing",
      "Worked out the physics of buoyancy, stability, drag, propulsion and PWM motor control",
      "Planned how to measure removal efficiency and adsorption capacity, and where lab testing is needed",
    ],
    skills: [
      { name: "Arduino and embedded control", detail: "Bluetooth serial commands, servo signals and ESC throttle control." },
      { name: "Motor control", detail: "PWM, brushed ESCs, H-bridges, and how DC motor torque and speed relate to current and voltage." },
      { name: "Soldering and wiring", detail: "Building and debugging a real circuit, not just a diagram." },
      { name: "Hull design and CAD", detail: "Going from hand sketches to a CAD model of a hull before building it." },
      { name: "Naval basics", detail: "Buoyancy, stability, metacentric height and how drag scales with speed." },
      { name: "Environmental materials", detail: "How biochar adsorbs heavy metals, and composite design trade-offs." },
      { name: "Test planning", detail: "Defining removal efficiency and adsorption capacity, and knowing what needs lab verification." },
      { name: "Teamwork and presenting", detail: "Splitting a build across a team and explaining the science to an audience." },
    ],
    tags: ["Arduino", "Bluetooth", "Electronics", "Soldering", "CAD", "Sustainability", "Materials", "Teamwork"],
    gallery: [],
    link: "",
  },
];
