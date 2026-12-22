const PORTFOLIO = {

  order: ["actuator", "engine", "biplane", "regen", "windtunnel", "dbf", "phoneholder", "hypersonics", "composites", "cfd-airfoil", "bfs", "cantilever"],

  profile: {
    name: "Krishiv Patel",
    tagline: "Aerospace engineering: propulsion, fluid systems, and experimental aerodynamics.",
    location: "Morris Plains, NJ",
    email: "krishivp23@gmail.com",
    phone: "973-255-6475",
    linkedin: "https://linkedin.com/in/krishivapatel",
    portrait: { src: "images_optimized/URTC2026_MIT_Portrait.jpg", caption: "At MIT for IEEE URTC, October 2026" },
    media: [],
    resume: "Krishiv_Patel_Resume.pdf",

    specs: [
      { k: "Degree",      v: "B.S. Aerospace Engineering, Rutgers" },
      { k: "Graduating",  v: "May 2027" },
      { k: "Minor",       v: "Mathematics, Energy Systems Certificate" },
      { k: "Focus",       v: "Propulsion, fluid systems, active flow control" },
      { k: "Published",   v: "IEEE MIT URTC 2026, GSET Research Journal" },
      { k: "Fellowship",  v: "NASA Space Grant Fellow (NJSGC), 2026–27" },
      { k: "Citizenship", v: "U.S. citizen" }
    ],

    highlights: [
      { k: "Education",     v: "B.S. Aerospace Engineering, Rutgers, May 2027" },
      { k: "Senior design", v: "Head of Design, 750 lbf IPA/N2O engine" },
      { k: "Research",      v: "NASA Space Grant Fellow, active flow control" },
      { k: "Published",     v: "First author, IEEE MIT URTC 2026" }
    ],

    intro: [
      "My work covers two areas: CFD and design for experimental aerodynamics, and liquid propulsion. I am Head of Design on a 750 lbf bipropellant engine for senior design, and I have worked on regenerative cooling at the Rutgers Rocket Propulsion Lab since March 2025.",
      "Each project page lists its scope, my role, the methods used, and the results."
    ]
  },

  featured: {
    project: "engine",
    title: "Ghost: 750 lbf bipropellant engine",
    subtitle: "Senior design, Head of Design",
    rows: [
      { k: "Thrust",        v: "750 lbf" },
      { k: "Propellants",   v: "IPA / N2O" },
      { k: "Chamber",       v: "300 psig" },
      { k: "Design O/F",    v: "3.2" },
      { k: "Throat / exit", v: "38.7 / 73.9 mm" },
      { k: "Injector",      v: "Pintle, printed AlSi10Mg" },
      { k: "Cooling",       v: "IPA regen, 54 channels" },
      { k: "Team",          v: "8 engineers" }
    ],
    views: [
      { label: "CAD", src: "images_optimized/LRE_Showcase_poster.jpg", alt: "CAD render of the Ghost redesign", cutout: true },
      { label: "Hot fire", video: "images/ghost_hotfire.mp4", src: "images_optimized/ghost_hotfire_poster.jpg", alt: "Ghost hot fire, May 2026" },
      { label: "Simulation", src: "images_optimized/sims/ghost-mach-1364.jpg", alt: "Mach number through the igniter flame passage, ANSYS Fluent" }
    ]
  },

  projects: [

    {
      id: "engine",
      tileTitle: "Ghost: 750 lbf engine",
      tileLine: "750 lbf, IPA/N2O, 300 psig chamber, pintle injector",
      cover: "images_optimized/covers/engine-hotfire.jpg",
      title: "Ghost: 750 lbf Bipropellant Rocket Engine",
      org: "Rutgers Senior Design, RRPL-affiliated",
      role: "Head of Design",
      dates: "May 2026 – Present",
      group: "Propulsion & Fluid Systems",
      tools: ["SolidWorks", "ANSYS Fluent", "GD&T"],
      specs: [
        { k: "Thrust target", v: "750 lbf" },
        { k: "Propellants",   v: "IPA / N2O, pressure-fed" },
        { k: "Chamber pressure", v: "300 psig" },
        { k: "Design O/F",    v: "3.2" },
        { k: "Throat / exit", v: "38.7 mm / 73.9 mm (Ae/At 3.65)" },
        { k: "Injector",      v: "Pintle, printed AlSi10Mg head" },
        { k: "Cooling",       v: "IPA regenerative, 54 channels" },
        { k: "Igniter",       v: "Estes F15-4 solid motor at the injector head" },
        { k: "Status",        v: "Redesign in progress. Head print planned for spring 2027, then cold flow and hot fire" },
        { k: "Team",          v: "8 engineers" },
        { k: "My scope",      v: "Igniter integration in the injector head, test stand" }
      ],
      summary: "Senior design project: Ghost, RRPL's 750 lbf pressure-fed IPA/N2O engine, which an 8-person team is redesigning this year after its May 2026 hot fire. I am responsible for the igniter: I designed its integration into the new injector head (the solid motor boss, flame passage, and removable sleeve) and ran the thermal and structural analysis behind it. I am also designing the static test stand for cold flow and hot fire.",
      bullets: [
        "Ghost hot fired in May 2026 and produced 50 lbf against a 750 lbf target. This semester I led the team that diagnosed the cause: ignition did not sustain in the chamber, combustion moved downstream of the throat, and the flow did not choke.",
        "Last year's senior design team changed Ghost's injector from coax to pintle; as a junior on that project I was one of the students who proposed the change. The new head keeps last year's pintle passages, N2O orifices and film cooling holes; my work on it is the igniter integration and the thermal and structural analysis behind it. IPA cools the chamber through 54 regenerative channels, then passes through the head manifold and 6 radial slots and flows down the outside of the post as a sheet. N2O flows down the pintle bore and exits radially through 36 orifices into that sheet at 90 degrees.",
        "For the May 2026 hot fire, Ghost was lit by a solid rocket motor at the nozzle end, as in previous years. The redesign moves the igniter, an Estes F15-4, to the injector head in a replaceable canister, so it fires down into the propellant spray and can be changed between hot fires without rebuilding the head. I am responsible for the igniter: sizing the flame hole into the chamber (set to 13/64 in. from an ANSYS Fluent sweep of hole diameter and motor throat diameter), a Fluent model of the exhaust path, and limiting heat transfer from the igniter into the IPA manifold.",
        "Static test stand design, including the feed system and high-pressure operating procedures."
      ],
      galleries: [
        {
          title: "Simulation library",
          intro: "ANSYS results behind the redesigned injector head and the igniter flame passage. All six are analysis only: the redesigned head has not been printed or tested.",
          items: [
            { src: "images_optimized/sims/ghost-mach-0100.jpg", tag: "Flow", title: "Mach number, 0.100 in. flame hole", caption: "Igniter flame path with the original 0.100 in. hole through the head. The hole is the choked plane, which back-pressures the motor. ANSYS Fluent, 2D axisymmetric." },
            { src: "images_optimized/sims/ghost-mach-1364.jpg", tag: "Flow", title: "Mach number, 13/64 in. flame hole", caption: "Same model with the hole enlarged to 13/64 in., the size selected from an eight-case sweep of hole diameter and motor throat diameter." },
            { src: "images_optimized/sims/ghost-boss-temp.jpg", tag: "Thermal", title: "Flame passage boss temperature at 10 s", caption: "Section through the boss: 316 stainless sleeve, air gap, AlSi10Mg head. Peak IPA-side wall temperature 361 K at the end of the run. ANSYS Fluent, transient." },
            { src: "images_optimized/sims/ghost-stress-whole.jpg", tag: "Structural", title: "Equivalent stress, whole head", caption: "Operating load case: 800 psi on the IPA-wetted faces and 300 psig on the chamber face. Peak 19,756 psi. ANSYS Mechanical, linear elastic AlSi10Mg." },
            { src: "images_optimized/sims/ghost-stress-wetted.jpg", tag: "Structural", title: "Equivalent stress, IPA-wetted faces", caption: "Same load case with the rest of the head shown transparent. The peak stress is on an IPA-wetted face." },
            { src: "images_optimized/sims/ghost-stress-section.jpg", tag: "Structural", title: "Section through the flame passage", caption: "IPA-only load case, cut through the flame passage axis. Peak 13,400 psi at the flame passage boss." }
          ]
        }
      ],
      media: [
        { src: "images_optimized/LRE_Showcase_1080p.mp4", poster: "images_optimized/LRE_Showcase_poster.jpg", caption: "CAD showcase of the Ghost redesign: spin, exploded view, and section cutaway. Rendered from the Nov 26, 2026 assembly, not test footage." },
        { src: "images/ghost_hotfire.mp4", poster: "images_optimized/ghost_hotfire_poster.jpg", caption: "Ghost hot fire, spring 2026. It made 50 lbf against a 750 lbf target: ignition did not sustain in the chamber, combustion moved downstream of the throat, and the flow never choked. The flame goes out about 4 s in while propellant keeps leaving the nozzle for another 6 s." },
        { src: "images/ghost_regen_flow_test.mp4", narrow: true, poster: "images_optimized/ghost_regen_flow_test_poster.jpg", caption: "Water flow test through Ghost's regenerative cooling channels" },
        { src: "images_optimized/Pintle_LRE_Slide_1080p.mp4", poster: "images_optimized/Pintle_LRE_Slide_poster.jpg", caption: "Design sheet animation of the Ghost redesign, CAD as of Nov 26, 2026: section cut, exploded view, propellant paths, and the ignition sequence. The combustion shown is illustrative, not test data." }
      ]
    },

    {
      id: "regen",
      tileTitle: "Regenerative cooling, lab engine",
      tileLine: "Chamber wall temperature 3% lower; hot fire May 2026",
      cover: "images_optimized/covers/regen.jpg",
      title: "Regenerative Cooling, 750 lbf Lab Engine",
      org: "Rutgers Rocket Propulsion Lab",
      role: "Design & Aerodynamics",
      dates: "Mar 2025 – Present",
      group: "Propulsion & Fluid Systems",
      tools: ["ANSYS Fluent", "SolidWorks", "MATLAB"],
      specs: [
        { k: "Engine",   v: "750 lbf, pressure-fed N2O/IPA" },
        { k: "Result",   v: "3% reduction in chamber wall temperature" },
        { k: "Milestone", v: "Hot fire, May 2026" }
      ],
      summary: "The lab's engine program, separate from Ghost, the senior design engine; both are 750 lbf class. I work on the regenerative cooling design.",
      bullets: [
        "Coolant channel sizing and flow analysis. Design changes I contributed to reduced chamber wall temperature by 3%.",
        "The engine was hot fired in May 2026."
      ],
      media: [
        { src: "images/rrpl_cold_flow.mp4", poster: "images_optimized/rrpl_cold_flow_poster.jpg", caption: "Cold flow test of the lab engine on the RRPL test stand" }
      ]
    },

    {
      id: "bfs",
      tileTitle: "Backward-facing step, planar vs axisymmetric",
      tileLine: "Planar and axisymmetric solutions of the same step in ANSYS Fluent",
      cover: "images_optimized/covers/bfs.jpg",
      title: "Backward-Facing Step: Planar vs Axisymmetric",
      org: "Rutgers, computational study",
      role: "Independent",
      dates: "2026",
      group: "Propulsion & Fluid Systems",
      tools: ["ANSYS Fluent", "MATLAB"],
      specs: [
        { k: "Solver",     v: "ANSYS Fluent" },
        { k: "Geometry",   v: "Backward-facing step, planar and axisymmetric" },
        { k: "Step location", v: "x = 4 mm, domain to 20 mm" },
        { k: "Regime",     v: "Laminar, peak velocity ~1.3e-2 m/s" }
      ],
      summary: "The backward-facing step is a standard test case for separated flow. I solved it in planar and axisymmetric form on the same geometry to compare separation length and pressure recovery.",
      bullets: [
        "Both cases show a recirculation region behind the step. Pathlines show the vortex and the point where the flow reattaches to the wall.",
        "Velocity fields, vector fields, and pathlines were compared directly. With the same inlet condition, the axisymmetric case has a lower peak velocity than the planar case because the flow area changes with radius.",
        "Static pressure was plotted along the step face and the outer wall. It shows a low-pressure region at the step corner and pressure recovery downstream as the flow reattaches.",
        "The outlet velocity profile was checked to confirm the flow had redeveloped before the exit, so the outlet boundary condition did not affect the solution."
      ],
      media: [
        { src: "images_optimized/Step planar.png",        caption: "Planar: velocity field, vector field, and pathlines. The recirculation vortex is in the step corner." },
        { src: "images_optimized/Steps axisymmetric.png", caption: "Axisymmetric: the same three views on the same geometry, with a lower peak velocity and a different reattachment point." },
        { src: "images_optimized/step extra.png",         caption: "Outlet velocity profile, static pressure along the step and outer wall, and velocity contour of the separated region." }
      ]
    },

    {
      id: "actuator",
      tileTitle: "Pulsed-air actuator, active flow control",
      tileLine: "Design 2 R2 in CAD; 155 m/s pulsed jet peak in CFD at a 4 psig plenum",
      cover: "images_optimized/covers/actuator.jpg",
      title: "Pulsed-Air Actuator for Active Flow Control",
      org: "Rutgers Dept. of Mechanical & Aerospace Engineering",
      role: "NASA Space Grant Fellow (2026–27) | Research Lead, Design & CFD (from Undergraduate Researcher)",
      dates: "Mar 2025 – Present",
      group: "Aerodynamics & Flow Control",
      tools: ["SolidWorks", "ANSYS Fluent", "ANSYS Mechanical", "MATLAB"],
      specs: [
        { k: "Program budget", v: "$45,000 (department, state grant, NASA Space Grant Fellowship)" },
        { k: "Fellowship",     v: "NJSGC Academic Year award, 2026–27" },
        { k: "Status",         v: "Design 2 R2 complete in CAD and simulation, Dec 2026. Not yet fabricated or tested" },
        { k: "Operating point", v: "4 psig plenum, 3,000 rpm, two-slot disk, 100 Hz" },
        { k: "Jet speed (2D CFD)", v: "155 m/s peak exit average, 108 m/s mean over the open time; target band 150 – 200 m/s" },
        { k: "Blowing ratio Cb", v: "Mean 1.79 to 1.16 at 4 psig across 60 – 90 m/s; 2.06 at 10 psig and 90 m/s; target about 2" },
        { k: "Pulse rate",     v: "10 – 200 Hz with two slots (300 – 6,000 rpm); 500 Hz with ten slots at 3,000 rpm" },
        { k: "Assembly",       v: "370 components, 811 mates, 0 mate errors (bolt-in valve plate version)" },
        { k: "Software",       v: "SolidWorks 2025, Ansys Student 2026 R1 (Fluent, Mechanical), MATLAB R2025b" },
        { k: "Tolerancing",    v: "ASME Y14.5 (2009 to date, 2018 going forward)" }
      ],
      summary: "A deployable flow control device intended to replace the fixed chines on a commercial engine nacelle. A chine is fixed geometry that sheds a vortex to keep flow attached over the wing at high angle of attack. It is needed at takeoff and landing but adds drag for the rest of the flight. The actuator would be used only when needed. A slotted disk spins under a plate slot and opens it twice per revolution, so air from a small plenum leaves the slot as a train of short jets. Every result on this page is from simulation or hand models: nothing has been built yet.",
      bullets: [
        "I am responsible for the CFD and the parametric CAD, and I tolerance the drawings for the intended manufacturing process.",
        "The first design was dropped. It met performance targets in simulation, but its external compressor feed coupled jet pressure to modulation frequency, and a manufacturability review with engineers from Calspan and GE found it impractical to manufacture.",
        "The second design uses a localized plenum at the actuator, which separates pressure generation from flow modulation and can be machined. The aerodynamic concept was reviewed by two former Boeing engineers, one a Technical Fellow.",
        "Revision R2 (December 2026) answers every item of the advisor design review: a one-piece 3/8 in acrylic top, a brushless DC motor in place of the stepper, no brush seal (the disk runs on the plate with a shim-set gap and PTFE dry film), a spring-loaded telescoping axle on an R8 thrust bearing, an 8 in Schedule 40 aluminium pipe plenum between slip-on flanges, and a bolt-in valve plate. The valve plate exists because the slot and bearing pocket sit 24 in from every edge of the 48.5 in bottom plate, out of reach of a mill or wire EDM.",
        "Structural checks in Ansys Mechanical at the 70 psig bound: the disk peaks at about 4,300 psi against a 6061-T6 yield of about 40,000 psi, and the valve plate bulges 0.0063 in. With two slots the pulse rate stays below the first rotor mode (324 Hz) up to 6,000 rpm.",
        "2D pulsed CFD (Fluent sliding mesh) at 4 psig and 3,000 rpm: the exit speed peaks at 155 m/s about 350 microseconds into the pass and a starting vortex pair leaves the slot after each pulse. The 150 to 200 m/s band is reached by the peak of each pulse, not by its mean.",
        "Slot-count study, nine cases: the pulse is set by how long the slot is open, not by the number of slots. Passes of about 360 microseconds or longer reach the band; at 6,000 rpm every disk peaks near 130 m/s. Two and ten slots at 3,000 rpm give the same first pulse within about 1 percent, so the recommendation is to build the two-slot disk first.",
        "Ports in a row along the flow: in a 2D section, firing each port 1.2 puff travel times after the one upstream gives 1.68 times the downstream peak of one port for three ports. With true-size ports in 3D the same delay gives 1.04 times, because each puff lifts off the wall as a vortex ring and passes over the next port. 3D cases with delays matched to the faster lifted puffs are running now.",
        "Model checks: a mesh 1.5 times finer changes the baseline by 1.3 percent or less, halving the time step changes peak flux by 2 percent or less, and the second computer reproduced the first exactly before its cases were accepted.",
        "Next: advisor decisions on the disk, regulator range and target definition, then procurement, fabrication, bench characterization and wind tunnel testing in spring 2027."
      ],
      galleries: [
        {
          title: "Schedule",
          intro: "The program from the first design to the 2027 deliverables, and a day-by-day view of the December 2026 revision. Planned dates are estimates until the design is frozen.",
          items: [
            { src: "images_optimized/actuator/gantt.svg", wide: true, tag: "Schedule", title: "Program Gantt chart", caption: "Done, in progress, planned and milestones, as of Dec 22, 2026." }
          ]
        },
        {
          title: "Design 2 R2 CAD",
          intro: "SolidWorks views of the bolt-in valve plate assembly, two-slot disk configuration unless noted. The whole assembly uses McMaster models plus machined, sourced or printed parts, with regular mates throughout.",
          items: [
            { src: "images_optimized/actuator/cad-rig-iso.jpg", tag: "Assembly", title: "Test rig", caption: "48 in clear acrylic chamber on the bench, with the actuator and plumbing under the table." },
            { src: "images_optimized/actuator/cad-rig-below.jpg", tag: "Assembly", title: "Test rig from below", caption: "Actuator stack, filter-regulator and supply lines hung under the table." },
            { src: "images_optimized/actuator/cad-section.jpg", tag: "Section", title: "Section through the axle", caption: "Plenum, disk under the valve plate, telescoping axle with its internal spring, bearings, shaft seal, coupling and motor." },
            { src: "images_optimized/actuator/cad-wedge.jpg", tag: "Section", title: "Wedge cut through the actuator", caption: "Quarter cut through the axle centreline, display only." },
            { src: "images_optimized/actuator/cad-stack.jpg", tag: "Assembly", title: "Actuator stack", caption: "Valve plate, flange stack and 8 in plenum pipe, machined flange cap, drive below." },
            { src: "images_optimized/actuator/cad-rotor-section.jpg", tag: "Section", title: "Rotating group and drive", caption: "Spring-loaded telescoping axle (3/4 in, 2.25 in engagement), dowel pin and key, flexible coupling to the brushless motor." },
            { src: "images_optimized/actuator/cad-under-table.jpg", tag: "Assembly", title: "Under the table", caption: "Bottom plate with the actuator stack, filter-regulator, solenoid valve, smoke and vent valves and tubing." },
            { src: "images_optimized/actuator/cad-plumbing.jpg", tag: "Assembly", title: "Air and smoke plumbing", caption: "Supply plumbing and valves, with the plenum flanges for reference." },
            { src: "images_optimized/actuator/cad-frame.jpg", tag: "Assembly", title: "Chamber frame", caption: "Side panels hidden: corner posts, angle rails, clamp strips, top and bottom plates. Every screw is reachable from outside with the walls up." },
            { src: "images_optimized/actuator/cad-disk-2slot.jpg", tag: "Part", title: "Disk, two slots", caption: "Two 0.25 x 0.709 in slots at r = 2.6234 in, with 0.45 in relief pockets so the slots can be milled." },
            { src: "images_optimized/actuator/cad-disk-10slot.jpg", tag: "Part", title: "Disk, ten slots", caption: "One of five disk configurations kept in the same part for the slot-count study." },
            { src: "images_optimized/actuator/cad-valve-plate.jpg", tag: "Part", title: "Valve plate from below", caption: "15.92 in bolt-in plate in cast aluminium tooling plate, carrying the 0.050 in jet slot and the bearing pocket." },
            { src: "images_optimized/actuator/cad-flange-cap.jpg", tag: "Part", title: "Flange cap", caption: "Machined flange cap that closes the bottom of the plenum. The motor plate hangs below it on standoffs." }
          ]
        },
        {
          title: "Structural checks",
          intro: "Ansys Mechanical (Student 2026 R1), at the 70 psig bound or the stated load. No part is near its strength limit.",
          items: [
            { src: "images_optimized/actuator/fea-valve-plate.jpg", tag: "Structural", title: "Valve plate, 70 psig plenum", caption: "8,140 psi peak and 0.0063 in bulge, against a tooling plate yield of about 15,000 psi. About 0.0004 in at the 4 psig operating point." },
            { src: "images_optimized/actuator/fea-disk-10slot.jpg", tag: "Structural", title: "Ten-slot disk, 6,000 rpm and 10 psi", caption: "4,340 psi peak and 0.0025 in rim lift, against a 6061-T6 yield of about 40,000 psi." },
            { src: "images_optimized/actuator/fea-rotor-mode1.jpg", tag: "Modal", title: "Rotating group, first mode", caption: "Two-slot rotor modes at 324, 871, 893 and 1,332 Hz. With ten slots the pulse rate crosses the first mode near 2,060 rpm, so the speed is chosen away from it." },
            { src: "images_optimized/actuator/fea-acrylic-wall.jpg", tag: "Structural", title: "3/8 in acrylic wall at relief pressure", caption: "2,820 psi peak principal stress and 0.20 in bulge at 0.075 psi. That is above the long-term crazing level for acrylic, so the chamber is not held at relief pressure for long." }
          ]
        },
        {
          title: "Jet and pulse CFD",
          intro: "2D Fluent models of the disk passing under the 0.050 x 0.709 in plate slot, results scaled to the slot length.",
          items: [
            { src: "images_optimized/actuator/cfd-pulse-velocity.jpg", tag: "Flow", title: "Pulsed jet, 300 microseconds into the pass", caption: "Velocity at 4 psig and 3,000 rpm. The slot is open for about 360 microseconds per pass." },
            { src: "images_optimized/actuator/cfd-pulse-vorticity.jpg", tag: "Flow", title: "After the pulse, 1.2 ms", caption: "With the slot closed the jet head rolls up into a vortex pair that separates and travels upward, slowing from about 30 to about 12 m/s." },
            { src: "images_optimized/actuator/plot-pulse-monitors.jpg", tag: "Monitors", title: "Pulse monitors", caption: "Slot flow, centreline speed and chamber peak through one pass for each pulsed case. The exit average peaks at 155 m/s and the centreline at 212 m/s." },
            { src: "images_optimized/actuator/cfd-70psig-mach.jpg", tag: "Flow", title: "70 psig bound, slot held open", caption: "Choked slot and an underexpanded jet with shock cells near 570 m/s. Used only to size parts." },
            { src: "images_optimized/actuator/plot-face-gap.jpg", tag: "Model", title: "Disk face gap and leakage", caption: "Thin-film model: about 2.2 scfm through a 0.005 in gap at 4 psig against 0.25 scfm of pulsed flow, so the disk runs on the plate and the shim starts small." }
          ]
        },
        {
          title: "Slot-count study",
          intro: "Nine 2D cases at 4 psig: 2, 4 and 10 slots, 600 to 6,000 rpm, and slot widths of 0.125, 0.25 and 0.5 in. A mesh 1.5 times finer changes the baseline by at most 1.3 percent.",
          items: [
            { src: "images_optimized/actuator/plot-slot-study.jpg", tag: "Study", title: "Exit speed, every case", caption: "Passes of about 360 microseconds or longer reach the 150 to 200 m/s band on their peak. Passes of 180 to 210 microseconds end before the jet has formed." },
            { src: "images_optimized/actuator/plot-slot-tradeoff.jpg", tag: "Study", title: "Slot count trade-off", caption: "Motor speed, jet-on fraction and air use against slot count. Ten slots give 500 Hz at 3,000 rpm with the same pulse, at about five times the air." }
          ]
        },
        {
          title: "Crossflow and ports in a row",
          intro: "The same slot and valve blowing into a boundary layer on a flat plate across an assumed 60 to 90 m/s takeoff and approach envelope (737-800 size nacelle), then several ports in a row along the flow in a 2D section.",
          items: [
            { src: "images_optimized/actuator/plot-cb-envelope.jpg", tag: "Crossflow", title: "Blowing ratio across the envelope", caption: "Mean Cb falls from 1.79 at 60 m/s to 1.16 at 90 m/s at 4 psig. Raising the plenum to 10 psig brings it to 2.06 at 90 m/s." },
            { src: "images_optimized/actuator/plot-delay-sweep.jpg", tag: "Row", title: "Two ports, firing delay sweep", caption: "Best delay 1.2 travel times (1,380 microseconds at 75 m/s), within 5 percent from 0.8 to 1.4. Spacing divided by free-stream speed is the worst choice." },
            { src: "images_optimized/actuator/plot-port-count.jpg", tag: "Row", title: "Number of ports", caption: "At the best delay two, three and four ports give 1.22, 1.68 and 1.90 times the peak of one port. Fired together they add under 10 percent." },
            { src: "images_optimized/actuator/plot-row-conditions.jpg", tag: "Row", title: "Three ports across conditions", caption: "Ratio of three ports to one from 1.53 to 2.10 over speed, pressure and boundary layer thickness; 1.15 with ports 4 in apart." }
          ]
        },
        {
          title: "True-size ports in 3D (in progress)",
          intro: "Half of a flat patch with the ports at full size, 449,658 cells for one port and 733,374 for three. Two timing cases with shorter delays are running, and more 3D runs finish Dec 23, 2026; this section will be updated with them.",
          items: [
            { src: "images_optimized/actuator/cfd-3d-one-port.jpg", tag: "3D", title: "One port, 1.2 ms after firing", caption: "Vortex cores (Q = 2e6 1/s²) coloured by speed. The puff lifts off as a vortex ring with a pair of streamwise vortices and stands 0.88 in high, 2.7 times its height in 2D." },
            { src: "images_optimized/actuator/cfd-3d-three-ports.jpg", tag: "3D", title: "Three ports at the 2D delay", caption: "Each lifted puff passes over the next port and the puffs stay separate." },
            { src: "images_optimized/actuator/plot-3d-row-ratio.jpg", tag: "3D", title: "Row against one port: 2D, thin check, 3D", caption: "The delayed row's gain appears in both 2D solutions and is absent in 3D (1.01 to 1.04), so the loss comes from the finite slot length and not the mesh." },
            { src: "images_optimized/actuator/plot-3d-frames.jpg", tag: "3D", title: "Puff passing over the next port", caption: "Vorticity on the symmetry plane as port 2 fires and 400 microseconds later. The jet from port 2 forms beneath and behind the lifted puff." },
            { src: "images_optimized/actuator/plot-3d-circulation.jpg", tag: "3D", title: "Streamwise circulation downstream", caption: "1.11 to 1.19 times one port with the delay. Streamwise vorticity is what a chine supplies." }
          ]
        }
      ],
      media: [
        { src: "images_optimized/actuator/cad-rig-iso.jpg", caption: "Design 2 R2 test rig in SolidWorks, Dec 2026: 48 in acrylic chamber, actuator and plumbing under the table" },
        { src: "images/actuator_n2_3000rpm_combined.mp4", poster: "images_optimized/actuator/poster_n2_3000rpm_combined.jpg", caption: "Two slots at 3,000 rpm (100 Hz), 4 psig: vorticity and velocity on fixed colour scales, with the slot exit speed plotted live. 2D Fluent sliding mesh." },
        { src: "images/actuator_n10_3000rpm_combined.mp4", poster: "images_optimized/actuator/poster_n10_3000rpm_combined.jpg", caption: "Ten slots at 3,000 rpm (500 Hz): the same first pulse as two slots, repeated five times as often." },
        { src: "images/actuator_n10_6000rpm_combined.mp4", poster: "images_optimized/actuator/poster_n10_6000rpm_combined.jpg", caption: "Ten slots at 6,000 rpm (1,000 Hz): the slot is open for 182 microseconds and each pulse peaks near 130 m/s, below the band." },
        { src: "images_optimized/Research_Full.png", caption: "Isometric concept render with partial transparency" },
        { src: "images/Disk_R5.pdf", caption: "Disk R5 manufacturing drawing" },
        { src: "images/Valve_Plate_R1.pdf", caption: "Valve plate R1 manufacturing drawing" }
      ]
    },

    {
      id: "biplane",
      tileTitle: "Biplane aerodynamics",
      tileLine: "Peak L/D 9.12 vs 4.21 monoplane across 51 configurations",
      cover: "images_optimized/covers/biplane.jpg",
      title: "Biplane Aerodynamics and Flow Control",
      org: "NASA New Jersey Space Grant Consortium, Rutgers",
      role: "Experimental Aerodynamics Research Intern",
      dates: "May 2026 – Aug 2026",
      group: "Aerodynamics & Flow Control",
      tools: ["ANSYS Fluent", "XFLR5", "OnShape", "Wind tunnel"],
      specs: [
        { k: "Configurations", v: "51, across two test matrices" },
        { k: "Reynolds number", v: "20,100" },
        { k: "Peak L/D",       v: "9.12 (NACA 2212 × 2212, 0°/5° decalage)" },
        { k: "Monoplane baseline", v: "4.21" },
        { k: "Team",           v: "5 Governor's School scholars, directed" }
      ],
      summary: "A NASA-funded summer internship open only to James J. Slade Scholars. I set the project scope, chose biplane decalage as the topic because experimental data on it is limited, and directed five high school scholars selected from the top 64 in New Jersey.",
      bullets: [
        "The work covered OnShape CAD, XFLR5 and ANSYS Fluent CFD, 3D printing, and wind tunnel testing.",
        "I built the test setup, the calibration procedure, and the data reduction workflow.",
        "Finite-span corrections (AR = 5, e = 0.8) were applied to separate three-dimensional downwash from low-Reynolds-number viscous effects.",
        "Stall of the top wing accounted for most of the total lift loss, and all of the best configurations placed the higher angle of attack on the lower wing.",
        "Published in The Governor's School of New Jersey Program in Engineering & Technology Research Journal and presented at the 2026 IEEE MIT Undergraduate Research Technology Conference."
      ],
      media: [
        { src: "images_optimized/HEATMAP3D_Matrix1_LD (4).png", caption: "Lift-to-drag comparison across top-wing and bottom-wing airfoil combinations" },
        { src: "images_optimized/HEATMAP3D_Matrix2_LD (4).png", caption: "Lift-to-drag surface map for the 2212×2212 decalage matrix" },
        { src: "images_optimized/EXP_Matrix1_Combined (1).png", caption: "Matrix 1 fixed-angle screening sweep: lift and drag coefficient trends. This is not the tuned-decalage result; the 9.12 peak comes from Matrix 2." },
        { src: "images/NJ Space Grant + JJ Slade - 2025-2026.pdf", caption: "Presentation to faculty and project stakeholders" }
      ]
    },

    {
      id: "windtunnel",
      tileTitle: "Wind tunnel airfoil lab",
      tileLine: "Being adopted as a module in the required MAE senior lab",
      cover: "images_optimized/covers/windtunnel.jpg",
      title: "Wind Tunnel Airfoil Lab",
      org: "Rutgers Dept. of Mechanical & Aerospace Engineering",
      role: "Wind Tunnel Lab Developer",
      dates: "Aug 2026 – Present",
      group: "Aerodynamics & Flow Control",
      tools: ["Wind tunnel", "SolidWorks", "Data reduction"],
      specs: [
        { k: "Status",    v: "Being adopted as a standard module, Rutgers MAE Senior Lab" },
        { k: "Audience",  v: "Required course, all Aerospace and Mechanical seniors" },
        { k: "Source",    v: "The summer NASA research campaign" }
      ],
      summary: "Adapting the summer research campaign into a single-session experiment for the senior lab, which is required for all aerospace and mechanical seniors. The procedure has to work without the developers present.",
      bullets: [
        "Adapted the calibration and data reduction workflow from the summer campaign into a student test procedure, with its limitations documented.",
        "Redesigning and reprinting the airfoil model set for repeated use.",
        "Working with the wind tunnel technician and two other developers."
      ],
      media: [
        { src: "images_optimized/wind_tunnel_setup.jpg", caption: "Wind tunnel setup from the summer 2026 biplane study, which the airfoil lab adopts: fan, throttle, load cell, panel meter and pressure monitor." },
        { src: "images/AirfoilLabManual-Matt_Rev.pdf", caption: "Wind tunnel test manual for the airfoil lab module" }
      ]
    },

    {
      id: "hypersonics",
      tileTitle: "Nose cone aerothermal analysis",
      tileLine: "Blunt vs sharp nose cones; Fluent and transient thermal",
      cover: "images_optimized/covers/hypersonics.svg",
      title: "Nose Cone Aerothermal Analysis",
      org: "University Consortium for Applied Hypersonics",
      role: "Aerodynamics Team Member",
      dates: "Jul 2025 – Dec 2025",
      group: "Aerodynamics & Flow Control",
      tools: ["ANSYS Fluent", "ANSYS Mechanical"],
      specs: [
        { k: "Flow solution", v: "ANSYS Fluent" },
        { k: "Conduction",    v: "ANSYS Mechanical, Transient Thermal" },
        { k: "Study",         v: "Blunt vs sharp trade study" }
      ],
      summary: "Analyzed nose cone geometries at hypersonic conditions to characterize shock structure and aerodynamic heating, with the flow solution and the conduction analysis run separately.",
      bullets: [
        "Blunt versus sharp trade study comparing drag against stagnation-point heating.",
        "Added an internal honeycomb structure for conductive heat dissipation.",
        "Contributed to wind tunnel test protocols intended to compare computational predictions with experimental data."
      ],
      media: [
        { src: "images_optimized/covers/hypersonics.svg", caption: "Schematic, not simulation output: a blunt nose holds a detached bow shock ahead of it, while a sharp cone carries an attached oblique shock from the tip." }
      ]
    },

    {
      id: "cfd-airfoil",
      tileTitle: "Camber and thickness effects on stall",
      tileLine: "Unsteady C_L 1.192 vs 0.768 steady past stall",
      cover: "images_optimized/covers/cfd-airfoil.jpg",
      title: "CFD Study of Camber and Thickness Effects on Stall",
      org: "Rutgers, computational study",
      role: "Independent",
      dates: "2026",
      group: "Aerodynamics & Flow Control",
      tools: ["ANSYS Fluent", "MATLAB"],
      specs: [
        { k: "Airfoils",   v: "NACA 2412, 0024, 2400" },
        { k: "Conditions", v: "0° – 25° AoA, V = 100 m/s" },
        { k: "Stall onset", v: "≈15° AoA, peak C_L ≈ 1.36 (2412)" },
        { k: "Key result", v: "Unsteady C_L 1.192 vs steady 0.768, 55% higher" }
      ],
      summary: "Steady and unsteady CFD of three NACA sections, separating the effects of camber and thickness on lift curve slope and stall, and comparing steady and unsteady solutions after stall.",
      bullets: [
        "Computed lift coefficients and plotted streamlines and velocity contours over the angle of attack sweep.",
        "Compared the results with Joukowsky theory: camber raises C_L at all angles and moves the zero-lift angle below 0°; thickness makes stall more gradual by delaying leading-edge separation.",
        "Ran transient simulations at 25° to capture startup, leading-edge separation, formation of the recirculation zone, and periodic vortex shedding.",
        "The time-averaged unsteady C_L was 55% higher than the steady value, so a steady solver underpredicts lift after stall at these conditions."
      ],
      media: [{ src: "images/Computational Investigation of Airfoil Aerodynamics and Flow Control.pdf", caption: "CFD analysis of airfoil aerodynamics and stall behavior in ANSYS Fluent" }]
    },

    {
      id: "dbf",
      tileTitle: "AIAA Design/Build/Fly",
      tileLine: "Ribs, stringers and landing gear; 12th of 107 teams, 2024",
      cover: "images_optimized/covers/dbf.jpg",
      title: "AIAA Design/Build/Fly Aircraft",
      org: "RU Airborne, Rutgers University",
      role: "Aerodynamics & Aerostructures",
      dates: "Oct 2023 – May 2026",
      group: "Structures & Mechanical",
      tools: ["SolidWorks", "XFLR5", "ANSYS"],
      specs: [
        { k: "Competition", v: "12th of 107, AIAA DBF 2024" },
        { k: "My scope",    v: "Ribs, stringers, landing gear" },
        { k: "Aero tools",  v: "XFLR5, ANSYS" }
      ],
      summary: "Team member for two and a half years, working on structures and aerodynamics.",
      bullets: [
        "Designed ribs, stringers, and landing gear as an aerostructures member, checking flight-critical components in SolidWorks.",
        "Improved aerodynamic efficiency 20% by optimizing the mission-specific airfoil selection through iterative modeling in XFLR5 and ANSYS."
      ],
      media: [
        { src: "images_optimized/Airborne.JPG", caption: "AIAA Design/Build/Fly aircraft during competition preparation" },
        { src: "images_optimized/airborne2.jpeg", caption: "Fuselage section redesigned to correct structural alignment" }]
    },

    {
      id: "composites",
      tileTitle: "Composite laminate strength",
      tileLine: "Hashin and max stress criteria; optimum ply angle 33°",
      cover: "images_optimized/covers/composites.jpg",
      title: "Composite Laminate Strength Analysis",
      org: "Aerospace Materials (650:449), Prof. Mark Gurvich",
      role: "Independent, four-part study",
      dates: "Feb 2026 – Apr 2026",
      group: "Structures & Mechanical",
      tools: ["MATLAB", "Composite analysis"],
      specs: [
        { k: "Material", v: "SM and HM carbon/epoxy" },
        { k: "Layup",    v: "Symmetric 8-ply [+Θ/−Θ/+30°/−30°]s" },
        { k: "Criteria", v: "Hashin (1980), maximum stress" },
        { k: "Result",   v: "Optimum ply angle 33°, matrix tension governing" },
        { k: "Code",     v: "~400 lines MATLAB, custom functions" }
      ],
      summary: "A four-part MATLAB analysis, from single-ply anisotropy to laminate strength prediction.",
      bullets: [
        "Stress and strain transformation between material and global axes, with properties swept over ply orientation.",
        "Laminate stiffness from the [A] matrix, mid-plane strains, and stresses in each ply.",
        "First-ply failure predicted with the Hashin and maximum-stress criteria; 2D and 3D failure envelopes found by bisection.",
        "Matrix tension in the −67.8° ply was the governing failure mode. Sweeping ply orientation gave the best first-ply-failure margin at 33°. The assignment load exceeds laminate capacity at every angle, so the sweep shows how much ply angle changes the margin; it is not a passing design.",
        "Shear was the dominant load, exceeding ply shear strength by a factor of 6.3."
      ],
      media: [
        { src: "images/Analysis of HM Carbon (Pan).pdf", caption: "Part 1: stress and strain transformation and anisotropy, HM carbon" },
        { src: "images/Analysis of SM Carbon Fiber (Pan).pdf", caption: "Part 2: laminate stiffness, mid-plane strains, and ply stresses, SM carbon" },
        { src: "images/Anisotropic Strength Analysis (SM Carbon, Pan).pdf", caption: "Part 3: Hashin and maximum-stress criteria with 2D and 3D failure envelopes" },
        { src: "images/Laminated Strength Analysis (SM Carbon Composite, Hashin [1980] Failure Criterion).pdf", caption: "Part 4: first-ply failure of the 8-ply laminate and the ply-angle sweep" }
      ]
    },

    {
      id: "phoneholder",
      tileTitle: "Universal phone holder, GD&T",
      tileLine: "Full ASME Y14.5 tolerance stack; course reference example",
      cover: "images_optimized/covers/phoneholder.jpg",
      title: "Universal Phone Holder",
      org: "Design of Mechanical Components (650:342)",
      role: "CAD and GD&T lead",
      dates: "Sep 2025 – Dec 2025",
      group: "Structures & Mechanical",
      tools: ["SolidWorks", "GD&T", "ANSYS Mechanical"],
      specs: [
        { k: "Assembly",   v: "4 subassemblies: mount, arm, damper, clamping" },
        { k: "Tolerancing", v: "Full ASME Y14.5 stack" },
        { k: "Materials",  v: "Aluminum alloy, PC/ABS" },
        { k: "Outcome",    v: "Adopted as the course reference example" }
      ],
      summary: "A four-subassembly phone mount with a complete tolerance stack. The course instructor adopted my drawing package as the reference example of the final project for later semesters.",
      bullets: [
        "The tolerance stack includes datum schemes, composite position tolerances, MMC and LMC modifiers, and section and detail views.",
        "Designed for manufacture in aluminum alloy and PC/ABS.",
        "Checked with ANSYS stress simulation.",
        "Designed within the limits of equipment I am certified to operate: Shopbot CNC, laser cutter, and FDM printer.",
        "Presented to more than 300 students and faculty."
      ],
      media: [
        { src: "images/all_drawings.pdf", caption: "Complete drawing package with GD&T for the critical components" },
        { src: "images/Video one.mp4", caption: "Phone holder assembly video 1" },
        { src: "images/video two.mp4", caption: "Phone holder assembly video 2" },
        { src: "images/video three.mp4", caption: "Phone holder assembly video 3" },
        { src: "images_optimized/LABLED ISOMETRIC.jpg", caption: "Labeled isometric of the universal phone holder assembly" }
      ]
    },

    {
      id: "cantilever",
      tileTitle: "Cantilever stress and fatigue life",
      tileLine: "Fatigue life 35,544 vs 10,251 cycles by stress criterion",
      cover: "images_optimized/covers/cantilever.jpg",
      title: "Cantilever Beam Stress and Fatigue Life",
      org: "Rutgers, finite element study",
      role: "Independent",
      dates: "Jun 2026",
      group: "Structures & Mechanical",
      tools: ["ANSYS Mechanical", "MATLAB"],
      specs: [
        { k: "Solver",            v: "ANSYS Mechanical, static structural" },
        { k: "Material",          v: "ANSYS default structural steel, yield 250 MPa" },
        { k: "Peak von Mises",    v: "431.86 MPa" },
        { k: "Peak max principal", v: "481.68 MPa" },
        { k: "Fatigue life, VM",  v: "35,544 cycles minimum" },
        { k: "Fatigue life, MPT", v: "10,251 cycles minimum" }
      ],
      summary: "Finite element study of an end-loaded cantilever beam, comparing von Mises and maximum principal stress and carrying both into a fatigue life prediction.",
      bullets: [
        "Both peak stresses exceed the 250 MPa yield strength of ANSYS default structural steel, so the linear-elastic result is not valid at the fillet. The next step is a converged fillet mesh and an elastic-plastic or strain-life analysis.",
        "Both stress measures peak at the fillet where the beam meets the fixed support. Maximum principal stress gives the higher peak and distinguishes tension from compression, which von Mises does not.",
        "Predicted fatigue life is 10,251 cycles under maximum principal stress and 35,544 cycles under von Mises, a difference of more than a factor of three.",
        "Both predictions put minimum life at the same location, just past the fillet; the outer span exceeds the 1e6 cycle cutoff.",
        "For a ductile beam in bending, von Mises is the usual criterion; maximum principal stress gives a more conservative result here."
      ],
      media: [
        { src: "images_optimized/cantilever1.png",     caption: "Equivalent (von Mises) stress, 431.86 MPa peak, against maximum principal stress, 481.68 MPa peak. Both localize at the support fillet." },
        { src: "images_optimized/cantileverVM.png",    caption: "Fatigue life under von Mises: 35,544 cycles minimum." },
        { src: "images_optimized/cantileverMPT.png",   caption: "Fatigue life under maximum principal: 10,251 cycles minimum, roughly a third of the von Mises prediction." }
      ]
    }
  ],

  /* ========================================================== */
  publications: [
    {
      title: "Experimental Investigation of Airfoil Aerodynamics and Flow Control Concepts: Mono and Biplane Configurations",
      venue: "2026 IEEE MIT Undergraduate Research Technology Conference",
      note: "Presented October 10, 2026. First author; co-corresponding with Dr. Edward DeMauro.",
      link: "",
      media: [
        { src: "images_optimized/URTC2026_Presenting_Biplane_Results.jpg", caption: "Presenting our biplane wind tunnel results at MIT with the GSET scholars, October 10, 2026" },
        { src: "images_optimized/URTC2026_Title_Slide_Authors.jpg", caption: "Opening the talk", half: true },
        { src: "images_optimized/URTC2026_Paper_Presenter_Badge.jpg", caption: "Paper presenter credential, Paper ID-236", half: true },
        { src: "images/IEEE_MIT_URTC_2026_Paper_ID-236.pdf", caption: "Camera-ready paper, 2026 IEEE MIT Undergraduate Research Technology Conference" },
        { src: "images/IEEE_MIT_URTC_2026_Presentation_ID-236.pdf", caption: "Slides presented at MIT, October 10, 2026 (Paper ID-236)" }
      ]
    },
    {
      title: "Experimental Investigation of Airfoil Aerodynamics and Flow Control Concepts: Mono and Biplane Configurations",
      venue: "GSET Research Journal, Governor's School of New Jersey",
      note: "Published July 2026. Sole corresponding author.",
      link: "",
      media: []
    }
  ],

  education: {
    school: "Rutgers University, School of Engineering",
    degree: "B.S. Aerospace Engineering, Minor in Mathematics, Energy Systems Certificate",
    dates: "Sep 2023 – May 2027",
    items: [
      "James J. Slade Scholar: graduate research program, 6 credits of graduate independent research (16:650:542, 16:650:543)",
      "Dean's List, 4 semesters",
      "NASA Space Grant Fellow, NJSGC Academic Year award, 2026–27",
      "NASA L'SPACE Mission Concept Academy, Fall 2026: thermal subsystem engineer on a lunar south pole mission concept, through a NASA-reviewed PDR",
      "Francisco Diaz-Masso Engineering Scholarship, NASA Space Grant Scholarship, Rutgers School of Engineering Scholarship",
      "Private Pilot Ground School completed; endorsed for FAA Private Pilot written examination"
    ],
    media: [
      { src: "images_optimized/plane1.jpeg", half: true },
      { src: "images_optimized/plane2.jpeg", half: true }
    ]
  },

  skills: [
    { group: "Analysis",  items: "ANSYS Fluent, ANSYS CFX, ANSYS Mechanical (Transient Thermal), XFLR5, MATLAB, Python, LabVIEW, classical lamination theory, composite failure criteria" },
    { group: "Design",    items: "SolidWorks, OnShape, ANSYS SpaceClaim, GD&T (ASME Y14.5-2018), design for manufacturability" },
    { group: "Experimental", items: "Wind tunnel testing and calibration, hot-wire anemometry, smoke flow visualization, data acquisition" },
    { group: "Fabrication", items: "Shopbot CNC, laser cutting, FDM 3D printing (certified operator)" }
  ]
};
