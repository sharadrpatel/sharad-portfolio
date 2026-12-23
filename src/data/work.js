// Research studies, design work, and the featured modeling project.
//
// line              → the one sentence shown on the homepage
// caseStudy: true   → gets a dedicated page at /work/:slug
//
// Every claim here should be traceable to public/CV.pdf. Where the CV gives no
// result yet, the entry says what the work is set up to answer instead.

export const RESEARCH = [
  {
    slug: "thumb-musculoskeletal-modeling",
    line: "I build OpenSim models of individual people's thumbs from ultrasound measurements, to estimate muscle forces in adults with and without arthritis.",
    index: "R.01",
    caseStudy: true,
    title: "Personalized models of the thumb in osteoarthritis",
    area: ["Biomechanics", "Musculoskeletal modeling"],
    lab: "Nichols Lab",
    org: "University of Florida",
    period: "Aug 2024 – Present",
    role: "Undergraduate Research Assistant",
    question:
      "If you build a thumb model from a person's own muscle measurements, how much do the predicted muscle forces change? And do those forces look different in people with thumb arthritis?",
    summary:
      "Carpometacarpal osteoarthritis (CMCOA) is arthritis at the base of the thumb. It makes pinching and gripping painful, but there's no direct way to measure the muscle forces involved. I build OpenSim models of individual people's thumbs, using muscle measurements from ultrasound, to estimate those forces in healthy older adults and in adults with CMCOA.",
    problem:
      "Most musculoskeletal models are scaled from cadaver data, so they may not match a real person's muscles very well, especially in older adults with arthritis. It also helps to know which measurements actually change the results, since some are much harder to collect than others.",
    approach: [
      {
        label: "Data collection",
        text: "I collect fine-wire EMG and Vicon motion capture while participants do pinch and grasp tasks, then process the signals in Python.",
      },
      {
        label: "Personalized models",
        text: "Each subject gets their own OpenSim thumb model, with Hill-type muscle parameters taken from ultrasound.",
      },
      {
        label: "Simulation",
        text: "I use inverse kinematics and static optimization to get joint angles, moment arms, and muscle forces for each task.",
      },
      {
        label: "Sensitivity",
        text: "I ran sensitivity and uncertainty analyses on optimal fiber length, tendon slack length, and physiological cross-sectional area to see which one matters most, and how measurement error carries through to the force estimates.",
      },
      {
        label: "Simpler model",
        text: "I built a reduced Hill-type model to check whether a much simpler setup shows the same personalization effects as the full OpenSim simulation.",
      },
      {
        label: "Statistics",
        text: "I also compared multi-muscle EMG across CMCOA stages using paired t-tests and two-way ANOVA.",
      },
    ],
    contributions: [
      "Collecting motion capture and fine-wire EMG data",
      "Signal processing and statistics in Python",
      "Building subject-specific models in OpenSim",
      "Designing and running the sensitivity and uncertainty analyses",
      "Setting up the reduced Hill-type model",
    ],
    outcomes: [
      {
        label: "Healthy vs. CMCOA",
        text: "Predicted muscle forces for both groups across pinch and grasp tasks.",
      },
      {
        label: "Key parameters",
        text: "Which ultrasound measurements have the biggest effect on the personalized model.",
      },
      {
        label: "Simpler model",
        text: "Whether a reduced model can stand in for the full simulation.",
      },
    ],
    tools: ["OpenSim", "Vicon", "Fine-wire EMG", "Python", "Ultrasound", "Hill-type models", "ANOVA"],
    figure: "hill",
  },
  {
    slug: "holt-lab",
    line: "Two simulation studies of how plasticity and dispersal evolve, and a computer vision project that measures leaf damage and disease from photos.",
    index: "R.02",
    caseStudy: true,
    title: "Evolution, dispersal, and plant disease in the Holt Lab",
    area: ["Evolutionary modeling", "Computational ecology", "Computer vision"],
    lab: "Holt Lab",
    org: "University of Florida",
    period: "Dec 2025 – Present",
    role: "Undergraduate Research Assistant",
    summary:
      "I work on three separate projects in the Holt Lab. Two are simulation studies in evolutionary ecology. One looks at how limits on phenotypic plasticity evolve, and the other at how dispersal evolves in patchy, variable habitats. The third uses computer vision to measure leaf damage and disease from photos.",
    subprojects: [
      {
        id: "plasticity",
        title: "Limits on plasticity and evolutionary rescue",
        short: "Can a population survive a changing environment better if the limits on its plasticity can evolve?",
        question:
          "When there are limits on how much a population can adjust its phenotype, and those limits can themselves evolve, does that change whether the population survives a changing environment?",
        background:
          "This project replicates and extends Khare, Holt & Scheiner (2024, Evolution), which modeled how developmental limits on phenotypic plasticity affect evolutionary rescue and genetic assimilation. In that model, each individual has a sigmoidal reaction norm with a fixed shape. I added two new sets of loci so the shape itself can evolve. One set controls where the reaction norm switches (its inflection point, E0), and the other controls how wide a range of phenotypes development can produce (Dc).",
        approach: [
          {
            label: "Replication",
            text: "Rebuilt the model and checked that it reproduces the published results before changing anything.",
          },
          {
            label: "Extension",
            text: "Added evolvable loci for the inflection point and the developmental range, with switches so I can compare four cases (neither evolves, only E0 does, only Dc does, or both do).",
          },
          {
            label: "Simulation",
            text: "Ran a sweep of about 424,000 replicate simulations on UF's HiPerGator cluster, varying environmental autocorrelation, the cost of plasticity, and developmental versus environmental noise.",
          },
        ],
        finding:
          "Early results suggest that letting the developmental range evolve substantially improves survival. Letting the inflection point evolve doesn't help, and when plasticity has a cost it even evolves in an unexpected direction.",
        status:
          "Finishing the replication figures and double-checking the noise settings across runs. Next I'm writing up a paper on the two new evolvable traits.",
        tools: ["Python", "Numba", "HiPerGator", "SLURM", "Individual-based simulation"],
      },
      {
        id: "dispersal",
        title: "How dispersal evolves in sink metapopulations",
        short: "Does natural selection push dispersal toward the rate that maximizes total population size?",
        question:
          "In a group of habitat patches that can't support a population on their own, does the dispersal rate that evolves match the rate that keeps the most individuals alive?",
        background:
          "Roy, Holt & Barfield (2005) showed that when conditions fluctuate out of sync across sink patches, moving between them can keep a population going (the inflationary effect), and total abundance peaks at an intermediate dispersal rate, m*. Dr. Holt's question is whether evolution actually lands on m*.",
        approach: [
          {
            label: "Baseline model",
            text: "Built a two-patch Ricker model with autocorrelated (AR(1)) environmental noise and global dispersal, and reproduced the hump-shaped abundance curve from Roy et al. (Fig. 4C).",
          },
          {
            label: "Invasion tests",
            text: "Set up resident versus rare-mutant competition following McPeek & Holt (1992), with a persistence rule based on mean abundance over a time window and Lyapunov exponents to find where populations persist.",
          },
          {
            label: "Invasion fitness",
            text: "Tracked the log ratio of mutant to resident abundance, whose slope gives invasion fitness directly, alongside pairwise invasibility plots.",
          },
        ],
        status:
          "The two methods currently give different estimates of the evolutionarily stable dispersal rate. I'm working out why, then sweeping across parameters to see how it compares with m*.",
        tools: ["Python", "Stochastic simulation", "Invasion analysis", "Pairwise invasibility plots"],
      },
      {
        id: "plant-disease",
        title: "Measuring leaf damage and disease from photos",
        short: "Two computer vision pipelines, one that measures leaves and one that finds disease in field images.",
        question: "Can leaf size, shape, damage, and disease be measured automatically and consistently from images?",
        background:
          "Measuring leaves and scoring disease by hand is slow and varies from person to person. I'm building two pipelines to automate it.",
        approach: [
          {
            label: "Leaf measurement",
            text: "Uses SAM 3 to find and segment each leaf, then measures area, perimeter, solidity, circularity, and other shape descriptors. Contour analysis picks out holes and tears, and a reference tag in each photo converts pixels to real units.",
          },
          {
            label: "Disease detection",
            text: "A YOLO-based detector for disease, including *Bipolaris gigantea*, in field images sampled across plots and distances. I've converted the first set of about 119 annotated images to Ultralytics format.",
          },
        ],
        status:
          "The leaf measurement pipeline works, and I presented it at a lab meeting. For disease detection, the next steps are finalizing the class labels, auditing the annotations, choosing between bounding boxes and segmentation masks, and training.",
        tools: ["Python", "SAM 3", "YOLO / Ultralytics", "OpenCV", "PyTorch"],
      },
    ],
    tools: ["Python", "Numba", "HiPerGator", "Stochastic simulation", "SAM 3", "YOLO"],
    figure: "sigmoid",
  },
  {
    slug: "lung-transplant-pgd",
    line: "I'm building a mechanistic model of the lung injury that can follow a transplant, to understand what causes it and who is at risk.",
    index: "R.03",
    caseStudy: false,
    title: "Modeling primary graft dysfunction after lung transplant",
    area: ["Mechanistic modeling", "Pulmonary"],
    lab: "Brunson Lab",
    org: "University of Florida",
    period: "May 2026 – Present",
    role: "Undergraduate Research Assistant",
    question:
      "What drives primary graft dysfunction, and could a mechanistic model help predict which patients are at risk?",
    summary:
      "Primary graft dysfunction (PGD) is an injury to a transplanted lung that shows up soon after surgery. I'm building a mechanistic model of PGD to understand what causes it and, eventually, to help with risk stratification. Alongside that, I'm doing a systematic review of the literature to figure out what the model needs to include.",
    approach: [
      {
        label: "Literature",
        text: "A systematic review of mechanistic and clinical PGD studies, to pull together what's already known and find the gaps.",
      },
      {
        label: "Model",
        text: "Building the mechanistic model based on what the review turns up.",
      },
    ],
    status: "Still early. I'm doing the literature review and starting on the model.",
    tools: ["Mechanistic modeling", "Systematic review"],
    figure: "pgd",
  },
  // Sources: public/CV.pdf and the publications list; the caudal block study handoff (Nov 2026) for the
  // study design, planning simulations, and status. The study has no participants yet, so nothing here
  // is a result from the study itself, and the mock-paper numbers are never used.
  {
    slug: "caudal-block-simulator",
    line: "I lead the efficacy study of our mixed-reality training simulator. The design is finished, and enrollment hasn't started yet.",
    index: "R.04",
    caseStudy: true,
    title: "Does a mixed-reality simulator improve infant caudal blocks?",
    area: ["Simulation-based training", "Clinical study design"],
    lab: "Dream Team Engineering",
    org: "University of Florida",
    period: "Jan 2024 – Present",
    role: "Surgical Research Team Captain · lead of the caudal block efficacy study",
    question:
      "After a short training session on our mixed-reality infant caudal block simulator, do anesthesiology residents place the needle closer to the target?",
    summary:
      "I captain Dream Team Engineering's surgical research team, and my main project is an efficacy study of our mixed-reality infant caudal block simulator. I'm responsible for the study design, running the sessions, the analysis, and the writing. The design is done and I presented it as a poster at BMES 2026, but we haven't enrolled anyone yet. Before this, the team's main simulator project was a 3D box-model trainer for kidney transplantation.",
    problem:
      "A caudal block is an ultrasound-guided injection into the caudal epidural space at the base of the spine, used for pain control in infants. The needle has to pass the sacrococcygeal ligament and stop in the right place, short of the dural sac. Trainees don't get many chances to practice on real infants. A simulator is only worth using if practicing on it actually makes people better at placing the needle, and that's what this study is designed to test.",
    approach: [
      {
        label: "Design",
        text: "A single-center pretest–posttest study with an attending comparison group, modeled on CSSALT's prostate biopsy simulator study (Lampotang et al., 2024). Participants are anesthesiology residents and attending anesthesiologists, all unpaid volunteers. A few of the proposed design choices are still being confirmed before IRB submission.",
      },
      {
        label: "Session",
        text: "Each session takes about 55 minutes. Participants do five scored, ultrasound-guided placements with the training aids off and get feedback. Then they practice for 20 minutes with the aids on, do five more scored placements with the aids off, and fill out surveys.",
      },
      {
        label: "Outcomes",
        text: "The primary outcome is the distance in millimeters from the needle tip to an expert-defined target at the moment the participant says the needle is placed. Secondary outcomes include successful placement, skin punctures, time, needle path length, angle error, confidence before and after (1 to 10), and a 31-item questionnaire adapted from MiSSES.",
      },
      {
        label: "Analysis",
        text: "Each participant counts once. Log deviations are averaged within each person and set, before and after are compared with a paired t-test, and residents are compared with attendings using Welch's t-test. Since there's no control arm, the paper can say people improved after training on the simulator, but it can't say the aids caused it.",
      },
      {
        label: "Planning simulations",
        text: "Before collecting any data, I stress-tested the methods by simulation in Python. That set the sample size and showed why the analysis has to work per participant rather than per placement. The effect size and variance are borrowed from the prostate biopsy study until a 3–5 person pilot replaces them.",
      },
      {
        label: "Kidney transplant trainer",
        text: "Before the caudal block study, the team's main project was a 3D box-model trainer for kidney transplantation, built with transplant surgeons. I co-authored a 2025 presentation of its controlled study and the 2026 BMES study-protocol poster. The team has also built liver transplant and infant IV placement simulators.",
      },
    ],
    contributions: [
      "Running the caudal block study, from the design and session plan to the analysis and writing",
      "Planning simulations and the Python analysis pipeline",
      "Methods, manuscript draft, and the BMES 2026 poster (first author)",
      "IRB applications, protocols, and statistical analysis plans across the team's studies",
    ],
    outcomes: [
      {
        value: "11–24%",
        label: "Why each person counts once",
        text: "In the planning simulations, tests that treated each placement as independent gave false positives 11–24% of the time instead of the expected 5%.",
      },
      {
        value: "85%",
        label: "Planned power",
        text: "34 residents (30 completing) and 10 attendings give 85% power to detect a 25% reduction in deviation, using borrowed variance. The pilot will recheck it.",
      },
      {
        label: "What comes next",
        text: "First, the simulator team at UF's CSSALT needs to build a locked test mode and a per-placement data export. After that, pediatric anesthesiologists define the target point, we run a pilot, and then we submit to the IRB and start recruiting.",
      },
    ],
    status: "Designed but not enrolling yet. We're waiting on the simulator's test mode and data export before the pilot and IRB submission.",
    tools: ["Study design", "Power analysis", "Monte Carlo simulation", "Python", "IRB protocols", "Statistical analysis plans"],
    figure: "caudal-block",
    secondaryFigure: "kidney-transplant",
  },
  {
    slug: "parkinsons-immunotherapy",
    line: "I'm the lead author on a systematic review of active, passive, and cell-based immunotherapies.",
    index: "R.05",
    caseStudy: false,
    title: "Immunotherapy and inflammation in Parkinson's disease",
    area: ["Neuroimmunology", "Translational"],
    lab: "Vedam-Mai Lab",
    org: "University of Florida",
    period: "Sept 2025 – Present",
    role: "Undergraduate Research Assistant · Lead author, systematic review",
    summary:
      "I'm the lead author on a systematic review of immunotherapy for Parkinson's disease. I designed the search strategy, screen and extract studies, and am pulling together the evidence on active, passive, and cell-based approaches. Alongside the review, I analyze datasets on immune markers, gut microbiome composition, and disease progression, with a focus on T-cell responses and inflammation along the gut–brain axis.",
    tools: ["Systematic review", "Data analysis", "Visualization"],
  },
];

// Class modeling project, finished Dec 2026. Source: the team's final industry white paper (Milestone 4,
// Dec 2, 2026) and its contribution matrix.
export const MODELING_FEATURE = {
  slug: "in-stent-restenosis",
  index: "M.01",
  caseStudy: true,
  title: "How oversized can a leg stent be? Modeling restenosis in nitinol stents",
  area: ["Mechanobiology", "Computational modeling"],
  lab: "Quantitative Physiology class project, team of 5",
  org: "University of Florida",
  period: "Aug – Dec 2026",
  role: "Clinical problem, physiology, and the methods",
  question:
    "How far can a self-expanding nitinol stent be oversized before its constant outward push makes the artery narrow again, and how does the stent's stiffness change that limit?",
  summary:
    "Restenosis is when an artery narrows again after a stent goes in, as smooth muscle cells multiply and lay down new tissue. Our team adapted a published model of coronary artery healing (Escuer et al., 2019) to self-expanding nitinol stents in the leg, which keep pushing on the artery wall for months after they're placed. Fit only to normally sized pig stents, the model predicted the regrowth in oversized ones (69% of the artery filled, against 64% measured). It puts the start of extra growth at about 1.3 times the artery's diameter, and shows that the stent's stiffness, not a fixed ratio, sets that limit. We wrote it up as a white paper for a stent maker's design team, using Medtronic's EverFlex stent as the case.",
  problem:
    "Peripheral artery disease narrows the arteries to the legs and affected an estimated 237 million adults worldwide in 2015. In the thigh's superficial femoral artery, self-expanding nitinol stents hold the artery open, but about a year later new tissue has narrowed it again in 19–37% of cases. These stents are made slightly larger than the artery and keep pushing outward after placement. The artery also tapers, so a long stent sized for its upper end is oversized at its lower end: in one study the stent-to-artery ratio averaged 1.30 at the top and 1.53 at the bottom, and the bottom narrowed more by about 10 months (49.5% against 36.9%). The published model we started from only covers the one-time injury from a balloon-expanded coronary stent.",
  approach: [
    {
      label: "Base model",
      text: "We re-implemented the Escuer model, which tracks injury, growth factors, the collagen-cutting enzyme MMP, collagen, quiet and growth-mode smooth muscle cells, and the endothelium across the artery wall. We simplified it to a 1D slice of the wall split into 40 rings, which comes to 241 coupled ODEs solved with SciPy's stiff BDF solver, and kept all 29 of its healing rate constants.",
    },
    {
      label: "Injury",
      text: "Instead of Escuer's stress-based injury, the starting injury comes from the Schwartz injury score measured in the pig study, which grades how deep the stent struts tear into the wall. It starts at 1 at the inner surface and falls linearly to 0 at a depth set by the score.",
    },
    {
      label: "Outward force",
      text: "The stent is treated as a spring whose push vanishes at its nominal diameter. Laplace's law turns the stent's push plus blood pressure into wall stress, and a push signal rises from 0 at three times normal stress to 1 at 8.1 times, averaged over each 120/80 heartbeat. Because the stent keeps opening as the artery remodels (a 240-day time constant, fit to stent diameters measured in patients), its push fades over months.",
    },
    {
      label: "Where the push acts",
      text: "We tried the push signal two ways. Treating it as extra injury predicted only 26% narrowing, so we rejected it. Feeding it into the switch that turns quiet smooth muscle cells into the growth mode matched the data, and that's the version we kept.",
    },
    {
      label: "Calibration",
      text: "New tissue is the added volume of smooth muscle cells and collagen. One gain on the collagen term was fit so the normally sized control pigs matched their measured 5.37 mm² of new tissue at 30 days, then held fixed for every other case.",
    },
    {
      label: "Checking",
      text: "We compared our version of the base model to the published coronary result, made a blind prediction for the oversized pigs, repeated it in a 2D model with injury under each stent strut, checked the patient data, and ran 999 Monte Carlo simulations over 13 uncertain inputs, refitting the gain each time.",
    },
  ],
  contributions: [
    "Conceptualization, with the clinical problem and the physiology behind it",
    "How the stent's outward force connects to smooth muscle cell switching and new tissue growth",
    "Wrote and led the methods section of the final white paper",
    "Reviewed and edited the full report",
  ],
  outcomes: [
    {
      value: "24.8%",
      label: "Base model check",
      text: "For Escuer's coronary case, our re-implementation gives 24.8% narrowing at 300 days. The published model reports about 25%.",
    },
    {
      value: "69%",
      label: "Blind prediction",
      text: "Fit only to the normally sized pigs, the model predicted that new tissue would fill 69% of the artery in the oversized pigs at 4 weeks. Li et al. measured 64% (95% confidence interval 53–76%). With the stent's push turned off, the model predicts 40%, the same as the normally sized pigs, so the push, not the slightly deeper injury, drives the difference. Across the Monte Carlo runs, 90% of predictions fell between 39% and 81%.",
    },
    {
      value: "1.30×",
      label: "Where extra growth begins",
      text: "For a 120 kPa stent at normal blood pressure, extra growth starts once the stent is 1.30 times the artery's diameter. Across all the uncertain inputs the limit ranges from 1.16× to 1.52×, and it falls below the usual 1.4× guideline in 76% of runs.",
    },
    {
      value: "1.52×",
      label: "With a softer stent",
      text: "Halving the stent's stiffness raises the limit to 1.52×, and doubling it lowers the limit to 1.21×. A stent about a third softer would make 1.4× safe.",
    },
    {
      value: "1.22×",
      label: "High blood pressure",
      text: "Higher blood pressure lowers the limit, to 1.26× at 140/90 and 1.22× at 160/100.",
    },
    {
      label: "Growth levels off",
      text: "Because a self-expanding stent keeps opening, its push fades to zero by about day 154, and new tissue levels off near 10 mm² after 3 months instead of climbing past 14 mm². Most of the extra growth happens in the first 3 months, so early follow-up matters most.",
    },
    {
      label: "Patients and the 2D check",
      text: "The 2D model with injury under each strut predicts more narrowing (87%) but the same sizing limit, so we kept the simpler one. For patients, the model correctly predicts that the narrower lower end of a long stent re-narrows more, but it underestimates how much, because it represents a healthy pig artery without plaque.",
    },
    {
      label: "What we recommended",
      text: "Measure the outward force of the company's self-expanding femoral stents (4.5–7.5 mm) to replace our assumed stiffness. Then run a three-arm pig study at 1.2×, 1.35×, and 1.5× oversizing, with histology at 4 weeks and 3 months, to test the limit. If both confirm it, explore a lower-force or tapered stent for long lesions, and build a 3D model of diseased arteries documented to ASME V&V 40. Clinical sizing shouldn't change until the pig study is done.",
    },
  ],
  status: "Finished in December 2026 with a final white paper.",
  tools: ["Python (SciPy)", "ODE modeling", "Parameter calibration", "Monte Carlo simulation", "Sensitivity analysis", "Technical writing"],
  figure: "isr-sizing-map",
  secondaryFigure: ["isr-model", "artery", "isr-blind-test", "isr-neointima", "isr-blood-pressure"],
};

// Teaching demo built for the MAP 4314 instructor, in the planning stage. Source: the team's design and
// prototyping plan (Oct 2026).
export const DUFFING_FEATURE = {
  slug: "duffing-oscillator",
  index: "M.02",
  caseStudy: true,
  title: "Building a tabletop Duffing oscillator to show chaos in class",
  area: ["Nonlinear dynamics", "Hardware prototyping"],
  lab: "Teaching demo for Dynamical Systems and Chaos (MAP 4314)",
  org: "University of Florida",
  period: "Oct 2026 – Present",
  role: "Team member; co-wrote the design and prototyping plan",
  question:
    "Can one device on an instructor's table show a pitchfork bifurcation, hysteresis, period doubling, and chaos on demand, with the live data plotted against the equations?",
  summary:
    "Our team is building a demo that a professor will use in her lectures for Dynamical Systems and Chaos (MAP 4314). It's a thin steel beam pulled toward two magnets and shaken at its base. Every parameter in the model is on a knob, and a laptop app solves the Duffing equation with the live settings and overlays it on the measured motion. We picked it over a Hopf circuit, a flutter reed, a Watt governor, and a pendulum because it covers more of the course than any of the others.",
  problem:
    "Bifurcations and chaos are usually taught with phase portraits on a slide. The professor asked for a demo that fits on an instructor's table with no utilities, lets students change the model's parameters and see them, plots device data against the numerical solution, and shows different behavior in different regimes. It also shows something students usually don't expect, which is a perfectly periodic push producing motion that never repeats.",
  approach: [
    {
      label: "Model",
      text: "The beam tip follows the forced Duffing equation, ẍ + δẋ + αx + βx³ = γ cos ωt. Each knob maps to one parameter: magnet spacing sets α (its sign change is the pitchfork), an eddy-current brake sets the damping δ, drive amplitude sets γ, and drive frequency sets ω. Magnet spacing is calibrated from equilibrium positions, δ from ring-down tests, and γ from an accelerometer on the base.",
    },
    {
      label: "Hardware",
      text: "Spring-steel shim clamped to a heavy base plate, two neodymium magnets on a lead-screw slide, and a copper or aluminum brake plate near the tip. The riskiest part is the drive, since the beam's natural frequency is likely a few hertz to about 15 Hz, so the first bench test compares a voice-coil shaker against a servo-driven Scotch yoke for stroke at low frequency.",
    },
    {
      label: "Electronics",
      text: "A microcontroller generates the sine drive, samples a Hall sensor at the beam tip and the base accelerometer on a fixed schedule, and streams frames over USB. A PI loop holds the measured base acceleration at the commanded γ, so the number in the model matches the hardware. Knob values show on an OLED and in the app.",
    },
    {
      label: "Software",
      text: "A Python app with live plots, sliders that mirror the knobs, an ODE overlay started from the measured state, Poincaré sections strobed at the drive phase, and an automatic amplitude sweep that builds a bifurcation diagram live. A simulated device that emits the same data from the ODE plus noise lets the app be finished before the hardware works.",
    },
    {
      label: "Testing",
      text: "Ten tests run from sensor calibration and ring-down fits through frequency sweeps for hysteresis, amplitude sweeps for period doubling, model overlay in periodic regimes (and Poincaré sections in chaotic ones), an hour-long endurance run, a classroom dry run, and a safety review for the magnets and moving parts.",
    },
  ],
  contributions: [
    "Co-wrote the design and prototyping plan, including the concept-to-knob mapping, governing model, architecture, test plan, and risks",
    "Mapped each hardware knob to a parameter of the Duffing equation and planned how to identify it from data",
  ],
  outcomes: [
    {
      label: "Regimes on demand",
      text: "Show at least three distinct behaviors repeatably in one class: one well, two wells, period doubling, and chaotic hopping between wells.",
    },
    {
      label: "Model vs. device",
      text: "Plot measured and simulated motion together, live, with the parameter values visible to the room. We're aiming for agreement within about 10% in periodic regimes. In chaos, we'll compare Poincaré sections instead.",
    },
    {
      label: "Easy to run",
      text: "Someone who didn't build it can set it up in about 10 minutes, with recorded parameter sweeps as a backup if the device can't come to class.",
    },
    {
      label: "Stretch goal",
      text: "Feed velocity back through the drive to add negative damping and bring back a Hopf bifurcation (Van der Pol–Duffing behavior).",
    },
  ],
  status: "Still in planning. The design is written up, and the first thing we'll build and test is the drive.",
  tools: ["Python", "SciPy", "PySide6 / pyqtgraph", "C++ firmware", "Teensy or STM32", "Hall and MEMS sensors"],
  figure: "double-well",
};

// SCUDEM 2025 entry (Outstanding award). Sources: our written report and the
// follow-up paper, both in public/papers/, and the MathWorks student
// competition winners page. The paper revisits the competition entry and finds
// that its "more models, less drift" result came from each added model also
// adding training data, so the outcomes below report both.
export const SCUDEM_FEATURE = {
  slug: "ai-model-collapse",
  index: "M.03",
  caseStudy: true,
  title: "Modeling AI model collapse when many models share the same data",
  area: ["Stochastic modeling", "Markov chains"],
  lab: "SCUDEM 2025, and a follow-up paper",
  org: "University of Florida team",
  period: "2025 – 2026",
  role: "Team member, co-author of the report and the follow-up paper",
  badge: "Outstanding award",
  question:
    "When many different AI models keep retraining on a mix of human data and each other's output, do they collapse more slowly than a single model does?",
  summary:
    "SCUDEM 2025's Problem B, \"An AI Ouroboros,\" asked what happens to AI model collapse when many models share the same data. Our team built two models in MATLAB, one for the early stage of collapse and one for the late stage, and received an Outstanding award, the competition's highest level. Afterward we went back and wrote the project up as a paper that explains both models with undergraduate probability and checks every formula against simulation. That second look showed that the competition entry's main result, that more models slow collapse, came from each added model also bringing more training data.",
  problem:
    "Shumailov et al. (2024, Nature) showed that a model trained over and over on its own output first loses rare events (the tails of the distribution) and eventually collapses into a narrow spike. Real AI systems don't train alone, though. New models learn from a mix of human data and output from many other models, and it wasn't clear whether that variety helps or hurts.",
  approach: [
    {
      label: "Model 1: Markov chain",
      text: "Each AI's output is a probability distribution over 500 categories. Every generation, the training data mixes human data with the average output of all the models, and each model retrains on samples from that mix. Written out, the whole system is a Markov-type process, since each generation depends only on the one before it.",
    },
    {
      label: "Early collapse",
      text: "We tracked KL divergence from the human distribution and how much of the distribution's tail survived over 40 generations, averaged across Monte Carlo trials, while varying the number of models (1, 3, or 5) and the share of AI-generated data.",
    },
    {
      label: "Model 2: Task space",
      text: "For late-stage collapse, we built a space of tasks with a binomial distribution and gave each task a geometric distribution of complexity. Each generation, the models sample synthetic data, refit by maximum likelihood estimation, and feed the result back into the task distribution, with half the training data AI-generated.",
    },
    {
      label: "Checking it",
      text: "We tested Model 2 on the single-model case first. One model trained on one task collapsed to a spike around that task within 10 generations, which matches what Shumailov et al. found.",
    },
    {
      label: "Revisiting it",
      text: "For the paper, we ported the code to Python and worked out what each model should do using tools from a first probability course: multinomial sampling, Markov chains, KL divergence, Jensen's inequality, and the Wright–Fisher model of genetic drift from population genetics. With no human data, Model 1 is exactly that model, with categories playing the part of gene variants. Every formula is checked against simulation.",
    },
    {
      label: "What the code was doing",
      text: "Two choices in our original code drove its headline numbers. Every model added a small count to each category and blended its fit with a uniform distribution, which pushes probability toward rare categories, so the tail looked like it grew. And each added model brought its own training samples, so more models also meant more data. Removing the smoothing brings the tail back to its human share (a ratio of 0.96 to 1.01).",
    },
  ],
  contributions: [
    "Co-developed both models and their MATLAB simulations",
    "Ran Monte Carlo experiments on drift and tail coverage",
    "Co-wrote the final report with Pranav Kulkarni",
    "Co-authored the follow-up paper, which explains both models analytically and checks them in Python. It has been submitted and is under review.",
  ],
  outcomes: [
    {
      value: "Outstanding",
      label: "SCUDEM 2025",
      text: "The highest award level. Our team is listed on MathWorks' student competition winners page.",
    },
    {
      value: "0.090",
      label: "Drift with 1, 3, 10, or 30 models",
      text: "With the total synthetic training data held at 12,000 samples and 90% of the data AI-generated, drift settled at 0.090 ± 0.001 however many models shared it. In our competition runs, five models showed about 45% less drift than one (0.15 against 0.28), but there each model brought its own samples.",
    },
    {
      value: "78%",
      label: "Rare events still produced",
      text: "Unbiased models keep the tail's total probability on average, yet the ecosystem steadily stops producing individual rare categories. After 60 generations at 90% AI-generated data it still produced 78% of them; with no human data, 12%. How long each one lasts follows the classic formula for losing a gene variant to drift.",
    },
    {
      value: "9×",
      label: "Bias amplification",
      text: "A model's built-in bias is multiplied by α/(1 − α) through the feedback loop, where α is the AI-generated share: nine times at 90%. More models help only with the part of their errors that is independent. When their errors are half-correlated, drift levels off at about half the single-model value however many there are.",
    },
    {
      label: "Sharpening erases the tail",
      text: "Sampling at temperature 0.9 or 0.8, a common way to make output more fluent, cut the tail to 0.17 and 0.12 of its human share, left 45% and 36% of rare categories, and raised drift more than tenfold. At 90% AI-generated data, fresh human data didn't prevent it.",
    },
    {
      label: "Late-stage collapse",
      text: "With half the data AI-generated, the task space collapsed into sharp spikes at the tasks each model trained on, usually in under 30 generations. The paper adds that tasks no model serves shrink back to the human share, and complex content disappears.",
    },
    {
      label: "What we concluded",
      text: "With a fixed share of human data, quality settles at a plateau; without it, collapse is slow; when models sharpen their output, it is fast. What matters most is how much new human data enters each generation and how differently the models make mistakes, not how many models there are. We presented the work at UF's Undergraduate Mathematics Research Symposium (April 2026).",
    },
  ],
  links: [
    { label: "Read the paper (PDF, under review)", href: "/papers/ai-ouroboros-model-collapse.pdf" },
    { label: "Read our competition report (PDF)", href: "/papers/scudem-2025-ai-model-collapse.pdf" },
    {
      label: "MathWorks winners page",
      href: "https://www.mathworks.com/academia/students/competitions/global-competitions/winners.html",
    },
  ],
  tools: [
    "MATLAB",
    "Python",
    "Markov chains",
    "Monte Carlo simulation",
    "KL divergence",
    "Wright–Fisher model",
    "Maximum likelihood estimation",
  ],
  figure: "scudem-team",
  secondaryFigure: ["scudem-kl", "ouroboros-volume", "ouroboros-estimator", "scudem-task-space"],
};

// SCUDEM XI 2026, Problem B (Outstanding award, given to 12 of the 71 teams,
// as reported by the team in Dec 2026). Sources: the team's slides
// (public/papers/) and our written guide to the model. Every result below
// comes from simulation.
export const CANOPY_FEATURE = {
  slug: "canopy-foraging",
  index: "M.07",
  caseStudy: true,
  title: "CANOPY: what matters when two foragers can talk",
  area: ["Agent-based modeling", "Differential equations"],
  lab: "SCUDEM XI 2026, Problem B",
  org: "University of Florida team",
  period: "2026",
  role: "Team member, with Yansheng Luo and Pranav Kulkarni",
  badge: "Outstanding award",
  question:
    "When two animals forage together and can call to each other, what matters most: how far apart they are, whether they talk, how much they say, or whether it's true?",
  summary:
    "For Problem B of SCUDEM XI, our team built CANOPY, a simulation of two spider monkeys foraging in a forest of fruiting trees. Each monkey runs on differential equations for its gut, energy, memory, and movement. It calls to its partner with a set level of detail and honesty, and it checks every tip it follows. We ran ten experiments on the model and then reduced it to three ODEs to check that it behaves the way we think it does. The main result was that where the two monkeys are matters a lot more than what they say to each other. CANOPY received an Outstanding award, the competition's highest level, given to 12 of the 71 teams that entered.",
  problem:
    "The prompt asked us to model two animals that search for food together and can communicate. We had to vary how much they talk, how much detail a call carries, and how accurate it is, including deliberate lies, then rank those factors and say how they trade off, for example distance against accuracy. Talking also has a cost, since a call can bring your partner to a tree you'd rather keep, which gives the caller a reason to lie or stay quiet, and spreading out covers more forest but makes calls harder to hear. We tied the model to a 2026 study of spider monkeys at Punta Laguna, Mexico (Ramos-Fernandez et al., *npj Complexity*), which found that a pair shares information best when their core ranges overlap by about a third.",
  approach: [
    {
      label: "The forest",
      text: "An 800 m square of fruit trees placed in clumps, with lognormal crop sizes so a few trees are huge and worth sharing. Fruit on each tree follows an ODE: it ripens over a window of days, rots at 0.3 per day, and drops as the monkeys eat it. Dry and wet seasons follow the paper. The dry season has fewer, patchier trees with shorter ripening windows.",
    },
    {
      label: "The monkeys",
      text: "Each monkey has ODEs for gut fullness, energy, and a running average of how well it's eating. Eating follows a Holling type II curve, and it leaves a tree when the intake there drops below 80% of its average (the marginal value theorem). Its memory of each tree fades over about a week. It always heads for whatever promises the most fruit per minute.",
    },
    {
      label: "Movement",
      text: "Position follows a stochastic differential equation with three parts, a push toward where the monkey wants to go, a spring that pulls the pair together when they drift too far apart and pushes them apart when they get too close, and a little random noise. While searching, the monkey takes Lévy-walk steps. We stepped it every minute with Euler–Maruyama.",
    },
    {
      label: "Calls and trust",
      text: "The chance a call is heard falls off logistically with distance, to 50% at 200 m. Calls range from silence to \"food here\" and up to tree size, other trees, and when each tree will run out. Messages can be garbled by honest noise or by four kinds of lies. The listener can't tell the two apart, so it checks each tip when it arrives and keeps a Beta belief about how trustworthy its partner is.",
    },
    {
      label: "Experiments",
      text: "Ten experiments, each comparing conditions forest by forest across 20 random forests and 60-day seasons, with 95% confidence intervals. A genetic algorithm let strategies evolve over 30 generations, and a sensitivity analysis ran 400 Latin hypercube parameter sets through a random forest, SHAP values, and Friedman's H² to rank the factors and find which ones interact.",
    },
    {
      label: "Checking it with ODEs",
      text: "We collapsed the simulation to three ODEs for the share of time spent searching, travelling, and feeding, using rates measured from each run. That gives an R₀-style threshold for whether calls alone could keep a pair fed.",
    },
  ],
  contributions: [
    "Co-developed CANOPY and its Python code with Yansheng Luo and Pranav Kulkarni",
    "Wrote the team's guide to the model, which walks through every equation and result so any of us could explain any part of it",
    "Co-authored the presentation",
  ],
  outcomes: [
    {
      value: "Outstanding",
      label: "SCUDEM XI 2026",
      text: "The highest award level, given to 12 of the 71 teams that entered.",
    },
    {
      value: "+3%",
      label: "What talking adds",
      text: "A pair that calls eats about 3% more fruit a day than a silent pair, in both seasons. If both knew every tree, they'd eat 21–40% more, so calls capture only 8–20% of what perfect information is worth.",
    },
    {
      value: "+15%",
      label: "What spacing adds",
      text: "Spreading out to about two hearing ranges apart raised intake by about 15%, whether or not the pair talked. Spacing and hearing range act as one ratio.",
    },
    {
      label: "Distance and accuracy don't trade off",
      text: "The best spacing stayed at 2–2.5 hearing ranges whether calls were perfect, half garbled, or dishonest. A plain \"food here\" plus the tree's size got most of the benefit, and even with half of every message garbled, talking still beat silence.",
    },
    {
      label: "Lying mostly moves food around",
      text: "A liar gained 4–5% and its victim lost 3–10%, but the pair as a whole lost at most 3%. Monkeys that could choose when to cheat almost always went quiet instead of lying, and close kin stayed honest.",
    },
    {
      label: "The ODEs agree",
      text: "Across 320 runs the three ODEs predicted the simulated feeding share with a mean error of 0.004. The threshold stayed between 0 and 0.09, far below 1. Most of the food comes from each monkey finding it on its own, which is why talking adds so little.",
    },
    {
      label: "Where it misses",
      text: "The simulated monkeys walk 2.1–2.9 km a day, inside the paper's range, and use bigger ranges in the dry season, as real ones do. But their core ranges overlap about twice as much as the paper's optimum, because both start and end every day at one sleeping site. Separate sleeping sites and bigger groups would be the next step.",
    },
  ],
  links: [
    { label: "View our slides (PDF)", href: "/papers/scudem-2026-canopy-slides.pdf" },
    { label: "The spider monkey study", href: "https://doi.org/10.1038/s44260-025-00060-0" },
  ],
  tools: ["Python", "Agent-based modeling", "ODEs and SDEs", "Genetic algorithm", "Random forest", "SHAP"],
  figure: "canopy-forest",
  secondaryFigure: ["canopy-talking", "canopy-spacing-noise", "canopy-meanfield"],
};

// Engineering design, shown in the Projects section.
export const DESIGN = [
  // Sources: public/CV.pdf for my part; the team's Design Innovation Summary (the Fall handoff report,
  // Dec 2, 2026) for the needs, targets, concept history, selection, and the Spring questions.
  {
    slug: "distal-biceps-repair",
    index: "D.01",
    caseStudy: true,
    title: "Distal biceps tendon repair system",
    area: ["Medical device design", "Orthopedics"],
    lab: "Senior design, sponsored by CONMED",
    org: "University of Florida",
    period: "Aug 2026 – Present",
    role: "Team member (team of 8)",
    question:
      "How can a single-incision distal biceps repair hold the tendon firmly through repeated loading, and keep the drill from plunging toward the nerve behind the radius?",
    summary:
      "This is my senior design project. Our team of eight is designing a distal biceps tendon repair system for CONMED, which doesn't yet have one. The fall semester ended with our design handoff: a far-cortex button and an interference screw, placed with a drill bit whose clutch stops it turning the moment it breaks through the far side of the radius, so it can't plunge toward the nerve there. The fixation follows published repairs, and the drill is what our team is adding. In the spring we build it and test whether the clutch stops reliably.",
    problem:
      "When the distal biceps tendon tears away from the radius, the elbow loses flexion and supination strength, and repair reattaches the tendon to the radial tuberosity. In the usual single-incision repair, the drill passes through both walls of the radius and a button deploys beyond the far wall, near the posterior interosseous nerve (PIN). The PIN is injured in about 1.6% of repairs, buttons touched the nerve while deploying in 6 of 12 cadavers in one study, and surgeons plunge past the far cortex at every level of training. The strongest fixation needs that far-cortex button, so the question became how to keep it while controlling how the far cortex is reached.",
    method:
      "We ranked the user needs from surgeon interviews, turned them into a design traceability matrix with marginal and ideal targets, benchmarked current repairs, screened seven concepts and then compared three in a weighted decision matrix, and planned the bench tests for the spring.",
    contribution:
      "I co-wrote the needs statement and traceability matrix and reviewed IP and regulatory requirements. That review pointed us to a Class II 510(k) pathway (21 CFR 888.3040) and gave us implant cost targets.",
    approach: [
      {
        label: "Needs",
        text: "From conversations with surgeons who perform the repair, we ranked five priority needs: withstand repeated loading while the tendon heals, minimize the risk of nerve injury, hold the tendon at its anatomic site, reliably confirm the implant is deployed, and minimize bone removal. Each became a row in the design traceability matrix with a metric and marginal and ideal targets.",
      },
      {
        label: "Benchmarking",
        text: "After cyclic loading, a cortical button held 440 N, a suture anchor 381 N, a bone tunnel 310 N, and an interference screw alone 232 N. Buttons inside the near cortex (unicortical) were safer for the nerve but displaced 4.2 mm and gapped 12.4 mm after cycling, beyond our 3 mm limit.",
      },
      {
        label: "Regulatory and IP",
        text: "Reviewed IP and regulatory requirements. The implant would likely be Class II under 21 CFR 888.3040, cleared through a 510(k) with the Arthrex BicepsButton as a predicate. The clutch drill is less certain, since the clutch-type cranial perforator it borrows from went through its own 510(k).",
      },
      {
        label: "Concept history",
        text: "We screened seven fixation concepts against the current button repair. Every one beat it on nerve safety and none beat it on strength, which moved our innovation from the implant to the drilling instrument: one concept's passive depth stop became an automatic clutch, borrowed from cranial perforators that stop turning when they break through the skull.",
      },
      {
        label: "Selection",
        text: "The final three were dual unicortical buttons, a far-cortex button with an interference screw, and dual far-cortex buttons. We scored them 1–3 on seven criteria, weighting adaptability for design improvement ×3 and speed of the procedure ×2. The far-cortex button with a screw and the clutch drill scored 26, against 21 and 15.",
      },
      {
        label: "Preliminary analysis",
        text: "Published CT data put the far-cortex hole a mean 9.4 mm, and at least 5.7 mm, from the PIN. A typical 4.2 mm freehand plunge would leave 1.5 mm at that minimum, and our ≤ 2 mm target leaves at least 3.7 mm. The clutch can't remove all the risk, though, since the button itself still deploys next to the nerve, so button length and profile became nerve-safety variables too.",
      },
      {
        label: "Spring plan",
        text: "Three questions, in order. Does the clutch stop at breakthrough across at least three foam densities and several approach angles? Showing a miss rate under 5% with 95% confidence takes at least 59 trials with no misses. Does a clutch-stopped hole still let the button pass and flip every time? And does the full construct survive 3,600 cycles at 50 N and still hold at least 310 N with a gap of 3 mm or less? If the clutch can't stop reliably, the fallback is dual unicortical buttons.",
      },
    ],
    specsIntro:
      "Seven rows from our design traceability matrix, with each target and how we plan to verify it. None of these are results yet.",
    specsBasisLabel: "Planned verification",
    specs: [
      {
        need: "Controlled drilling",
        target: "≤ 2 mm plunge past the far cortex, every trial (ideal ≤ 1 mm)",
        basis: "Drill synthetic bone backed by ballistic gel; plunge = drilled depth minus far-cortex depth",
      },
      {
        need: "Clutch reliability",
        target: "≥ 95% correct stops and no missed stops across ≥ 3 foam densities",
        basis: "Repeat drilling across densities and approach angles; record early and missed stops",
      },
      {
        need: "Fixation strength",
        target: "No failure over 3,600 cycles at 50 N; ≥ 310 N after cycling (ideal ≥ 440 N)",
        basis: "Cyclic loading, then load to failure",
      },
      {
        need: "Tendon position",
        target: "Tendon–bone gap ≤ 3 mm after cycling (ideal ≤ 2 mm)",
        basis: "Measure the gap with markers or video",
      },
      {
        need: "Bone removal",
        target: "Near hole ≤ 8 mm and far hole ≤ 3.2 mm",
        basis: "Measure the drilled holes",
      },
      {
        need: "No thermal damage",
        target: "Peak temperature < 47 °C, 1–2 mm from the tunnel wall (ideal < 44 °C)",
        basis: "Measure temperature while drilling",
      },
      {
        need: "Cost",
        target: "≤ $800 single-use kit, with the clutch as a reusable instrument",
        basis: "Supplier quotes against the market price of competing kits",
      },
    ],
    contributions: [
      "Needs statement and design traceability matrix",
      "Target specifications from the literature and standards",
      "Benchmarking existing repair constructs",
      "IP and regulatory review",
    ],
    outcomes: [
      {
        value: "26 / 30",
        label: "Selected concept",
        text: "The far-cortex button with an interference screw and clutch drill scored 26 in the weighted decision matrix, ahead of dual unicortical buttons (21) and dual far-cortex buttons (15). It keeps the strongest published fixation and an existing 510(k) predicate.",
      },
      {
        value: "≥ 3.7 mm",
        label: "Nerve margin with the clutch",
        text: "At the closest published hole-to-nerve distance, a 2 mm plunge limit leaves at least 3.7 mm to the PIN, against 1.5 mm after a typical freehand plunge.",
      },
      {
        label: "Design handoff",
        text: "The concept is defined down to its four parts (the clutch drill bit, the far-cortex button, the interference screw, and the instructions for use), and its requirements and test methods are written. Nothing has been built or tested yet, so the central claim, that a clutch makes far-cortex drilling safer, is still a hypothesis.",
      },
      {
        label: "What's still open",
        text: "Whether the button is commercial or custom, the screw's material and size, how the surgeon confirms the button is seated (fluoroscopy today), and whether the clutch trips on lost axial load or on torque.",
      },
    ],
    status: "Fall design handoff done. Bench prototyping and testing of the clutch drill start in the spring.",
    tools: ["Design controls", "FDA / ISO / ASTM standards", "Benchmarking", "Regulatory analysis", "Decision matrix", "Test planning"],
    figure: "biceps-construct",
    secondaryFigure: "biceps-prototype",
  },
  {
    slug: "pediatric-crutch",
    index: "D.02",
    caseStudy: true,
    title: "Height-adjustable crutch for kids",
    area: ["CAD", "Technical drawing"],
    lab: "CAD final project, BME 3012",
    org: "University of Florida",
    period: "Oct 2025",
    role: "Solo project (every part, drawing, and the assembly)",
    question:
      "Can a crutch for growing kids adjust to their height and lock securely, with every part drawn well enough to manufacture?",
    summary:
      "For my CAD final project I designed a height-adjustable axillary crutch in Onshape for children and shorter teens. It has 11 parts, a telescoping leg that locks with a pin, a dimensioned and toleranced drawing for each part, and an assembly that simulates the height adjustment.",
    problem:
      "Kids grow out of fixed-length crutches, so this one needed to adjust to different heights and lock securely.",
    method:
      "I designed an 11-part telescoping crutch in Onshape, sized with the clinical rule that crutch length is about 77% of height. It fits users from 1.33 to 1.56 m with about 180 mm of pin-locked adjustment. The assembly uses slider mates and travel limits to simulate the telescoping leg.",
    contribution:
      "Dimensioned drawings for every part with ±0.01 mm tolerances at the sliding and pin interfaces, material choices for each part, and a technical report on the design reasoning, tolerancing, limitations, and next steps like FEA and a spring-loaded lock.",
    approach: [
      {
        label: "Sizing",
        text: "An axillary crutch should be about 77% of the user's height. Collapsed, the crutch is 1,023 mm tall, and about 180 mm of travel takes it to roughly 1,203 mm, which fits users from 1.33 to 1.56 m.",
      },
      {
        label: "Parts",
        text: "A forked upper frame (one part, mirrored for left and right), a lower frame and extendable leg that telescope, a three-way connector joining them, shoulder and hand rests, a floor cap, and three locking pegs. I picked aluminum alloy for the frames for strength, weight, and corrosion resistance, and stainless steel for the pegs.",
      },
      {
        label: "Drawings",
        text: "Each part has a multiview drawing with general tolerances by decimal place (±0.1, ±0.01, ±0.001 mm). I tightened the peg holes and the bore the leg slides through to ±0.01 mm, since each peg has to pass through holes in both frames.",
      },
      {
        label: "Assembly",
        text: "Fastened mates hold the fixed joints. Slider mates move the telescoping leg, limited to 47–230 mm so it reaches every pin hole and no further, and let each peg slide in and out without its head passing through the frame.",
      },
    ],
    contributions: [
      "Modeled all 11 parts and the assembly in Onshape",
      "Made a dimensioned multiview drawing for each part, with tolerances and material choices",
      "Wrote the technical report, including the design's weaknesses and next steps",
    ],
    outcomes: [
      {
        value: "≈ 180 mm",
        label: "Height adjustment",
        text: "From 1,023 mm collapsed to about 1,203 mm extended, in pin-locked steps.",
      },
      {
        label: "Strengths",
        text: "The parts are realistic and modular, and the forked frame is stable and has a row of holes, so the hand grip can be moved too.",
      },
      {
        label: "Limitations",
        text: "The pegs have nothing holding them in and would work loose with use, the rests aren't shaped for comfort, the leg uses a pin instead of a spring-loaded lock, and I haven't simulated loads yet.",
      },
      {
        label: "Next steps",
        text: "A spring-loaded lock and retained pegs, finite element analysis to cut weight while keeping stiffness, a curved upper frame, and contoured, textured grips.",
      },
    ],
    links: [{ label: "Read the report (PDF)", href: "/papers/crutch-cad-report.pdf" }],
    tools: ["Onshape", "Fusion 360", "Tolerancing", "Technical writing"],
    figure: "crutch-assembly",
    secondaryFigure: "crutch-drawing",
  },
  {
    slug: "prosthetic-hand",
    index: "D.03",
    title: "Muscle-controlled 3D-printed prosthetic hand",
    area: ["Embedded systems", "Assistive devices"],
    lab: "GRiP Gaming Team",
    period: "Aug 2023 – May 2024",
    problem:
      "A child with a below-elbow amputation needed a prosthetic hand they could control with their own muscles.",
    method:
      "We built a 3D-printed hand. I worked on the electronics and code, programming the hand to close when an EMG sensor on the biceps picks up a signal.",
    contribution: "Circuits and control software, as part of the Circuits & Software team.",
    tools: ["Arduino", "C++", "EMG sensors", "3D printing"],
  },
];

// COMAP MCM/ICM 2026, Problem A. Source: the team's paper.
export const MCM_FEATURE = {
  slug: "smartphone-battery",
  index: "M.04",
  caseStudy: true,
  title: "Why phone batteries drain unevenly",
  area: ["ODE modeling", "Uncertainty quantification"],
  lab: "2026 MCM/ICM, Problem A",
  org: "COMAP Mathematical Contest in Modeling",
  period: "2026",
  role: "Team member and co-author of the paper",
  badge: "Successful Participant",
  question:
    "Why does a phone's battery percentage drop in uneven jumps over a day instead of in a straight line, and which parts of the phone actually drive it?",
  summary:
    "For Problem A of the 2026 Mathematical Contest in Modeling, our team built a continuous-time model of a smartphone's state of charge over a 16-hour day. Instead of subtracting charge at a fixed rate, it ties battery drain to processor, network, and display use, plus battery temperature, efficiency, and effective capacity. Our paper was recognized as a Successful Participant.",
  problem:
    "Phones usually estimate remaining battery by extrapolating in a straight line, which is why they can die sooner than the percentage suggests. The real drain depends on what the phone is doing, when, and how hot the battery gets, and those effects feed back on each other.",
  approach: [
    {
      label: "Core equation",
      text: "We started from Coulomb counting, where the rate of change of state of charge is the current drawn, scaled by Coulombic efficiency and divided by effective capacity. Normalizing by capacity keeps the state of charge between 0 and 1, like the percentage on a phone.",
    },
    {
      label: "Usage",
      text: "We split the total current into processor, network, and display draw, all gated by a screen on/off indicator. Screen time was scattered randomly across a 07:00 to 23:00 waking window, and processor and network load followed truncated Fourier series.",
    },
    {
      label: "Feedbacks",
      text: "We coupled in three nonlinear effects. A Newton-cooling equation handles battery temperature, an Arrhenius model of SEI-related losses handles Coulombic efficiency, and the Peukert effect shrinks usable capacity at high current.",
    },
    {
      label: "Sensitivity",
      text: "We treated 22 parameters as uniform random variables and ran 10⁴ Monte Carlo samples through UQLab, using linear and rank correlations to see which ones moved the final state of charge after 16 hours.",
    },
  ],
  contributions: [
    "Co-developed the ODE model and its MATLAB implementation",
    "Worked on the global sensitivity analysis and time-to-empty simulations",
    "Co-wrote the paper",
  ],
  outcomes: [
    {
      value: "Successful Participant",
      label: "MCM/ICM 2026",
      text: "COMAP's recognition for a complete paper that addressed the problem.",
    },
    {
      label: "What drives drain",
      text: "Current-draw terms for the processor, network activity, and background load had the strongest effect on the final charge. Screen brightness mattered less than we expected, and temperature acted mostly indirectly, through efficiency and capacity.",
    },
    {
      label: "Uneven decline",
      text: "Simulated state of charge falls in steep steps during heavy use instead of in a straight line, which helps explain why phones sometimes shut down earlier than their battery indicator predicts.",
    },
    {
      label: "Recommendations",
      text: "Cutting processor-heavy background work does more than dimming the screen, and keeping a stable Wi-Fi connection avoids the repeated high-power \"tail\" after network activity.",
    },
  ],
  links: [{ label: "Read our paper (PDF)", href: "/papers/mcm-2026-smartphone-battery.pdf" }],
  tools: ["MATLAB", "ode45", "UQLab", "Monte Carlo simulation", "Sensitivity analysis"],
  figure: "mcm-sensitivity",
  secondaryFigure: "mcm-soc",
};

// MAP 4484 team project. Source: the class presentation.
export const SEATROUT_FEATURE = {
  slug: "seatrout",
  index: "M.05",
  caseStudy: true,
  title: "Modeling Florida's Gulf spotted seatrout to test fishing rules",
  area: ["Population modeling", "Parameter estimation"],
  lab: "MAP 4484 class project, team of 3",
  org: "University of Florida",
  role: "Team member, with Pranav Kulkarni and Hiren Patel",
  question:
    "How has the Gulf spotted seatrout population changed since 2000, and what fishing pressure would let it recover instead of keep shrinking?",
  summary:
    "For a math modeling class, we built population models for spotted seatrout on Florida's Gulf coast and fit them to the data in FWC's 2024 stock assessment (2000 to 2023). We checked the fitted model against the assessment's spawning stock biomass, forecast ten years ahead under different fishing rates, and proposed four management changes.",
  problem:
    "Spotted seatrout is one of Florida's most popular inshore fish. Nobody counts the fish directly. What you get instead are indexes of abundance (catch per unit of fishing effort from anglers, and fishery-independent surveys), each on its own scale. The model has to infer the population behind those noisy indexes before it can say anything about how much fishing is sustainable.",
  approach: [
    {
      label: "Baseline",
      text: "Because the data are annual, we started with a discrete, year-by-year logistic model, where births follow logistic growth and a removal term accounts for harvest. We fit growth rate, carrying capacity, starting biomass, and a catchability scale factor to the CPUE index by minimizing a log-residual loss with the Nelder–Mead method.",
    },
    {
      label: "Two indexes",
      text: "We upgraded to a logistic model with fishing mortality F(t) taken from the assessment, fit to two independent indexes at once, the fishery-dependent MRIP catch rate and the fishery-independent FIM survey. Using both as separate readings of the same hidden biomass made the estimates of r and K more reliable.",
    },
    {
      label: "Age structure",
      text: "We also built a two-state juvenile–adult ODE with Beverton–Holt recruitment, natural mortality for each stage, a maturation rate, and F-based catch removals from each stage.",
    },
    {
      label: "Forecasts",
      text: "We projected the stock ten years forward under constant fishing rates: the status quo (F = 0.27/yr), 20% less effort, 20% more, and F_MSY, the rate that gives maximum sustainable yield.",
    },
  ],
  contributions: [
    "Co-developed the logistic and juvenile–adult models in Python",
    "Co-wrote the parameter fitting, validation, and 10-year harvest forecasts",
    "Co-authored the management proposals and the final presentation",
  ],
  outcomes: [
    {
      value: "≈ 10%",
      label: "Typical error vs. assessment",
      text: "Scaled to the assessment's spawning stock biomass, which we did not fit to, the model's log RMSE was 0.095, about 9.9% typical relative error.",
    },
    {
      value: "0.119/yr",
      label: "Estimated F_MSY",
      text: "Less than half the current fishing rate of about 0.27/yr.",
    },
    {
      label: "Forecasts",
      text: "At the status quo rate, and even with 20% less effort, the forecast stock keeps declining over the next decade. Only fishing near F_MSY turned it back toward the maximum-sustainable-yield level.",
    },
    {
      label: "Proposed rules",
      text: "Cut the Big Bend bag limit from 5 to 3 fish, ban night fishing during the spring and summer spawning season, close key spawning grounds near grass flats, and allow 4 fish in deeper winter waters to offset the spawning-season limits.",
    },
  ],
  links: [{ label: "Code on GitHub", href: "https://github.com/sharadrpatel/Fish_Stock_ODE_Modeling" }],
  tools: ["Python", "SciPy", "NumPy", "pandas", "Matplotlib", "Jupyter"],
  figure: "seatrout-forecast",
  secondaryFigure: "seatrout-validation",
};

// Independent sports analytics project. Source: the shot-dna repository README
// and the published write-up on GitHub Pages.
export const SHOT_DNA_FEATURE = {
  slug: "shot-dna",
  index: "M.06",
  caseStudy: true,
  title: "Shot DNA: describing NBA players by the shots they take",
  area: ["Sports analytics", "Statistical modeling"],
  lab: "Independent project",
  org: "R, Quarto, and D3",
  period: "2026",
  role: "Solo project (data pipeline, models, write-up, and explorer)",
  question:
    "Can you describe an NBA player by where they shoot, how hard those shots are, and how often they make them anyway, and then find who in the league shoots most like them?",
  summary:
    "An R project built on every regular-season NBA shot from 2009–10 through 2025–26, about 3.5 million of them. It has an interactive explorer for any player with 300 or more shots in a season, a written piece on Stephen Curry's 2015–16 season, five analysis notebooks, and shareable player cards.",
  problem:
    "Box scores tell you how many points a player scores. Shot charts show how they get them, but comparing players fairly takes a model of shot difficulty, a way to separate real shotmaking from noise, and a sensible measure of similarity.",
  approach: [
    {
      label: "Expected FG",
      text: "A logistic GAM on distance, angle, and shot type with a random effect for each shooter, then predicted without it, so it gives the expectation for an average shooter. Checked with five-fold cross-validation by game using log loss, Brier score, AUC, and calibration.",
    },
    {
      label: "Shotmaking",
      text: "Effective FG% minus expected eFG%, reported with a standard error and shrunk toward the league average. One season of shotmaking has a split-half reliability of 0.70, compared with above 0.92 for where a player shoots from.",
    },
    {
      label: "Similarity",
      text: "Nine standardized shot-profile features and Euclidean distance. A player pair's similarity score is the share of all pairs in the league that are farther apart.",
    },
    {
      label: "Archetypes",
      text: "k-means for k from 2 to 10, checked with silhouette scores, bootstrap stability, and agreement with Ward clustering.",
    },
    {
      label: "Explorer",
      text: "A static D3 site built from files the pipeline exports, so it doesn't need a server. Every number in the written piece is computed from the data when the page renders.",
    },
  ],
  contributions: [
    "Data pipeline from stats.nba.com shot charts and play-by-play",
    "Expected-FG model, shotmaking estimates, similarity, and clustering",
    "The written piece and five analysis notebooks in Quarto",
    "The interactive D3 explorer and player cards",
  ],
  outcomes: [
    {
      value: "3.5M",
      label: "Shots analyzed",
      text: "Every regular-season NBA shot from 2009–10 through 2025–26.",
    },
    {
      value: "64",
      label: "Curry's closest match, 2015–16",
      text: "Damian Lillard scored only 64 out of 100 that season, mostly because of 85 shots from 28 feet and beyond. In 13 of Curry's 15 full seasons, his closest match scored 94 or higher.",
    },
    {
      label: "A flaw in the data",
      text: "In older seasons, scorekeepers mostly wrote the descriptive shot label when the shot went in. Back in 2009–10, pull-up threes were 72% made versus 35% for plain jump-shot threes. The labels leaked the outcome, so I only use shot type from 2022–23 on, when the effect is gone.",
    },
    {
      label: "The clusters aren't clean",
      text: "Shot profiles don't fall into clean groups. The site uses six archetypes because they're useful, and the notebook notes that three would be more stable.",
    },
  ],
  links: [
    { label: "Read the Curry piece", href: "https://sharadrpatel.github.io/shot-dna/analysis/story.html" },
    { label: "Open the explorer", href: "https://sharadrpatel.github.io/shot-dna/" },
    { label: "Code on GitHub", href: "https://github.com/sharadrpatel/shot-dna" },
  ],
  tools: ["R", "GAMs", "Mixed effects", "k-means", "ggplot2", "Quarto", "D3"],
  figure: "shot-dna-explorer",
};

// Cell Engineering Lab team study (BME3323L). Source: our final presentation
// (Apr 17, 2026) and the CV entry. "Lab B" in the slides is our group.
export const COLLAGEN_FEATURE = {
  slug: "collagen-fibroblasts",
  index: "L.01",
  caseStudy: true,
  title: "Does a collagen coating push fibroblasts toward myofibroblasts?",
  area: ["Cell culture", "Tissue engineering"],
  lab: "Cell Engineering Lab (BME3323L)",
  org: "Team of 4, University of Florida",
  period: "Apr 2026",
  role: "Team member (study design, cell culture, assays, and analysis)",
  question:
    "Does coating the culture surface with Type I collagen shift human dermal fibroblasts away from dividing and toward becoming myofibroblasts?",
  summary:
    "When a wound heals, fibroblasts can turn into contractile myofibroblasts that make α-smooth muscle actin (α-SMA). Collagen is one of the main proteins cells grip in the extracellular matrix, so our team ran a four-week study testing whether a collagen-coated surface on its own, with no added growth factors, pushes human dermal fibroblasts toward that state.",
  problem:
    "This transition is usually driven with soluble signals like TGF-β. Changing the surface the cells grow on could steer them without changing what's in the media. Before starting, we set two success criteria. We wanted at least 15% more α-SMA-positive cells and at least a 10% longer doubling time than the uncoated controls.",
  approach: [
    {
      label: "Cell culture",
      text: "Thawed, passaged, and seeded human dermal fibroblasts using aseptic technique, including trypsinization, hemocytometer counts with trypan blue exclusion, and Type I collagen coating (1:10 in PBS) on the experimental plates.",
    },
    {
      label: "Metabolic assay",
      text: "AlamarBlue at three seeding densities in triplicate, reported as percent reduction against blank wells and the highest-density wells.",
    },
    {
      label: "Live/dead imaging",
      text: "Calcein AM for live cells and ethidium homodimer-1 for dead cells, with a Hoechst nuclear stain, imaged in the DAPI, GFP, and RFP channels.",
    },
    {
      label: "Migration",
      text: "A 48-hour scratch wound-healing assay with brightfield images at 0, 8, 24, 32, and 48 hours, measuring percent closure and closure rate.",
    },
  ],
  contributions: [
    "Designing the study and its success criteria with the team",
    "Thawing, passaging, counting, and seeding cells",
    "Running the AlamarBlue, live/dead, and scratch assays",
    "Analyzing the results and tracking down assay artifacts",
  ],
  outcomes: [
    {
      value: "2×",
      label: "Faster wound closure",
      text: "Our collagen-coated replicate closed at 2.51%/hr versus 1.25%/hr for the uncoated control. A parallel collagen replicate closed more slowly (0.49%/hr), so this needs more trials.",
    },
    {
      label: "Adhesion",
      text: "Live/dead imaging showed denser, more even cell coverage on collagen than the sparse, clustered cells on the uncoated control.",
    },
    {
      label: "Assay issues",
      text: "AlamarBlue readings were close to saturation at moderate densities, and one blank well read higher than a seeded well. We recommended seeding below 20,000 cells per well and pipetting blanks without bubbles.",
    },
    {
      label: "Not answered yet",
      text: "Proliferation still looked strong on collagen, so the shift we hypothesized hadn't shown up yet. Testing the success criteria needs α-SMA immunofluorescence and doubling-time measurements, which we proposed as next steps.",
    },
  ],
  tools: ["Mammalian cell culture", "Aseptic technique", "Fluorescence microscopy", "AlamarBlue", "Live/dead staining", "Scratch assay"],
  figure: "celllab-fluorescence",
  secondaryFigure: ["celllab-wound-healing"],
};

export const WETLAB_FEATURES = [COLLAGEN_FEATURE];

export const MODELING_FEATURES = [MODELING_FEATURE, DUFFING_FEATURE, SCUDEM_FEATURE, MCM_FEATURE, SEATROUT_FEATURE, SHOT_DNA_FEATURE, CANOPY_FEATURE];

export const CASE_STUDIES = [...RESEARCH, ...WETLAB_FEATURES, ...MODELING_FEATURES, ...DESIGN].filter((w) => w.caseStudy);

// Old URLs that should keep working.
const ALIASES = { "plasticity-disease-dynamics": "holt-lab" };

export function findCaseStudy(slug) {
  return CASE_STUDIES.find((w) => w.slug === (ALIASES[slug] ?? slug));
}
