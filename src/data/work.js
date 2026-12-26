// Research studies, design work, and modeling projects.
//
// line              → the one sentence shown on the homepage
// caseStudy: true   → gets a dedicated page at /work/:slug
//
// Every claim here should be traceable to public/CV.pdf or the source named
// above the entry. Where there is no result yet, the entry says so.

export const RESEARCH = [
  {
    slug: "thumb-musculoskeletal-modeling",
    line: "OpenSim models of the thumb, each built from one person's ultrasound, that estimate muscle forces in adults with and without arthritis.",
    caseStudy: true,
    title: "Personalized thumb models for osteoarthritis",
    area: ["Biomechanics", "Musculoskeletal modeling"],
    lab: "Nichols Lab",
    org: "University of Florida",
    period: "Aug 2024 – Present",
    role: "Undergraduate Research Assistant",
    question:
      "How do thumb muscle forces in adults with carpometacarpal osteoarthritis differ from those in healthy older adults?",
    summary:
      "Carpometacarpal osteoarthritis (CMC OA) affects the joint at the base of the thumb and makes it hurt to pinch or grip. We can't measure the muscle forces directly, so I estimate them with OpenSim models built from each participant's own ultrasound.",
    problem:
      "Most musculoskeletal models are scaled from cadaver data. They can be a poor match for a living person's muscles, especially in an older adult with arthritis. Building the model from the person's own measurements should help. Some of those are much harder to collect than others, though, so we also want to know which ones matter.",
    approach: [
      {
        label: "Data collection",
        text: "Participants pinch and grasp while I record fine-wire EMG and Vicon motion capture. Then I process the signals in Python.",
      },
      {
        label: "Modeling",
        text: "Each participant gets an OpenSim thumb model with Hill-type muscle parameters taken from ultrasound. From there, inverse kinematics and static optimization give me joint angles, moment arms, and muscle forces for each task.",
      },
      {
        label: "Statistics",
        text: "I compare muscle activation across stages of CMC OA, using multi-muscle EMG with paired t-tests and two-way ANOVA.",
      },
      {
        label: "Next steps",
        text: "I'll run sensitivity and uncertainty analyses on optimal fiber length, tendon slack length, and physiological cross-sectional area. Then I'll test whether a reduced Hill-type model can reproduce the full simulation.",
      },
    ],
    contributions: [
      "Collecting motion capture and fine-wire EMG data",
      "Signal processing and statistics in Python",
      "Building the subject-specific OpenSim models",
      "Planning the sensitivity analysis and the reduced model",
    ],
    outcomes: [
      {
        label: "Group comparison",
        text: "Estimate muscle forces in healthy adults and adults with CMC OA as they pinch and grasp.",
      },
      {
        label: "Key measurements",
        text: "Find out which ultrasound measurements change a personalized model the most.",
      },
      {
        label: "Reduced model",
        text: "See whether a simpler model can stand in for the full simulation.",
      },
    ],
    tools: ["OpenSim", "Vicon", "Fine-wire EMG", "Python", "Ultrasound", "Hill-type models", "ANOVA"],
  },
  {
    slug: "holt-lab",
    line: "Simulations of how plasticity and dispersal evolve, and software that measures leaf damage and disease from photos.",
    caseStudy: true,
    title: "Evolutionary ecology and plant disease imaging",
    area: ["Evolutionary modeling", "Computational ecology", "Computer vision"],
    lab: "Holt Lab",
    org: "University of Florida",
    period: "Dec 2025 – Present",
    role: "Undergraduate Research Assistant",
    summary:
      "I have three projects in the Holt Lab. Two are simulation studies in evolutionary ecology, one on the limits of phenotypic plasticity and one on dispersal between patchy habitats. For the third, I'm building computer vision tools that measure leaf damage and disease in photographs.",
    subprojects: [
      {
        id: "plasticity",
        title: "Limits on plasticity and evolutionary rescue",
        question:
          "If the limits on a population's plasticity can evolve, is it more likely to survive environmental change?",
        background:
          "This builds on Khare, Holt, and Scheiner (2024, Evolution), who modeled how developmental limits on plasticity affect evolutionary rescue and genetic assimilation. In their model, every individual has a sigmoidal reaction norm with a fixed shape. I added two sets of loci so the shape can evolve. One sets the inflection point (E0), and the other sets the range of phenotypes that development can produce (Dc).",
        approach: [
          {
            label: "Replication",
            text: "Before changing anything, I rebuilt the original model and made sure it reproduced the published results.",
          },
          {
            label: "Extension",
            text: "I can switch each set of loci on separately, which gives four cases to compare: neither trait evolves, only E0, only Dc, or both.",
          },
          {
            label: "Simulation",
            text: "I ran about 424,000 replicate simulations on UF's HiPerGator cluster, varying environmental autocorrelation, the cost of plasticity, and developmental and environmental noise.",
          },
        ],
        finding:
          "So far, populations survive much better when the developmental range can evolve. Letting the inflection point evolve doesn't help, and when plasticity has a cost, it evolves in a direction we didn't expect.",
        status:
          "I'm finishing the replication figures and checking the noise settings across runs. Then I'll write the paper.",
        tools: ["Python", "Numba", "HiPerGator", "SLURM", "Individual-based simulation"],
      },
      {
        id: "dispersal",
        title: "Dispersal in sink metapopulations",
        question:
          "When no patch of habitat can support a population by itself, does evolution favor the dispersal rate that keeps the most individuals alive?",
        background:
          "Roy, Holt, and Barfield (2005) showed that moving between sink patches can keep a population going, as long as conditions in the patches fluctuate out of sync. Total abundance peaks at an intermediate dispersal rate, m*. Dr. Holt wants to know whether evolution ends up there too.",
        approach: [
          {
            label: "Baseline model",
            text: "I built a two-patch Ricker model with autocorrelated (AR(1)) environmental noise and global dispersal. It reproduces the hump-shaped abundance curve in Roy et al. (Fig. 4C).",
          },
          {
            label: "Invasion tests",
            text: "Following McPeek and Holt (1992), I introduce a rare mutant into a resident population and let the two compete. I judge persistence by mean abundance over a time window and by Lyapunov exponents.",
          },
          {
            label: "Invasion fitness",
            text: "I also measure fitness from the slope of the log ratio of mutant to resident abundance, and compare that with pairwise invasibility plots.",
          },
        ],
        status:
          "Right now the two methods disagree on the evolutionarily stable dispersal rate. Once I know why, I'll sweep across parameters and compare the result with m*.",
        tools: ["Python", "Stochastic simulation", "Invasion analysis", "Pairwise invasibility plots"],
      },
      {
        id: "plant-disease",
        title: "Measuring leaf damage and disease",
        question: "Can we measure leaf size, shape, damage, and disease consistently from photographs?",
        background:
          "Scoring leaves by hand is slow, and the scores change with whoever is doing it. I'm building two image analysis pipelines to replace it.",
        approach: [
          {
            label: "Leaf measurement",
            text: "SAM 3 segments each leaf, and the pipeline measures its area, perimeter, solidity, circularity, and other shape descriptors. Contour analysis finds the holes and tears. A reference tag in each photo lets me convert pixels to real units.",
          },
          {
            label: "Disease detection",
            text: "A YOLO-based detector will pick out disease, including *Bipolaris gigantea*, in field images taken across plots and distances. The first set of about 119 annotated images is already in Ultralytics format.",
          },
        ],
        status:
          "The leaf measurement pipeline works, and I've presented it at a lab meeting. The disease detector has further to go. I still have to settle the class labels, audit the annotations, choose between bounding boxes and masks, and train it.",
        tools: ["Python", "SAM 3", "YOLO / Ultralytics", "OpenCV", "PyTorch"],
      },
    ],
    tools: ["Python", "Numba", "HiPerGator", "Stochastic simulation", "SAM 3", "YOLO"],
  },
  {
    slug: "lung-transplant-pgd",
    line: "A mechanistic model of the lung injury that can follow a transplant, with a systematic review to guide it.",
    caseStudy: false,
    title: "Modeling primary graft dysfunction after lung transplant",
    area: ["Mechanistic modeling", "Pulmonary"],
    lab: "Brunson Lab",
    org: "University of Florida",
    period: "May 2026 – Present",
    role: "Undergraduate Research Assistant",
    summary:
      "Primary graft dysfunction (PGD) is an injury to the transplanted lung that shows up soon after surgery. I'm building a mechanistic model of what drives it. In the long run, the goal is to help identify patients at higher risk. I'm also doing a systematic review of the mechanistic and clinical literature, which will tell us what the model needs to include.",
    status: "It's early. The review is underway, and I've started on the model.",
    tools: ["Mechanistic modeling", "Systematic review"],
  },
  // Sources: public/CV.pdf and the publications list; the caudal block study handoff (Nov 2026) for the
  // study design, planning simulations, and status. The study has no participants yet, so nothing here
  // is a result from the study itself, and the mock-paper numbers are never used.
  {
    slug: "caudal-block-simulator",
    line: "I lead a study of whether a simulator helps residents learn infant caudal blocks. The design is done, and we haven't started enrolling.",
    caseStudy: true,
    title: "Testing a mixed-reality simulator for infant caudal blocks",
    area: ["Simulation-based training", "Clinical study design"],
    lab: "Dream Team Engineering",
    org: "University of Florida",
    period: "Jan 2024 – Present",
    role: "Surgical Research Team Captain and study lead",
    question:
      "After a short training session on the simulator, do anesthesiology residents place the needle closer to the target?",
    summary:
      "I'm captain of the surgical research team at Dream Team Engineering, and I lead our efficacy study of a mixed-reality simulator for infant caudal blocks. I'm responsible for the study design, sessions, analysis, and writing, and I presented the design as a poster at BMES 2026. We haven't enrolled any participants yet.",
    problem:
      "A caudal block is an ultrasound-guided injection into the epidural space at the base of the spine, used to control pain in infants. The needle has to pass the sacrococcygeal ligament and stop short of the dural sac, and trainees get few chances to practice on real patients. A simulator could give them more. First, we have to show that practicing on it improves needle placement.",
    approach: [
      {
        label: "Design",
        text: "It's a single-center pretest–posttest study with a group of attendings for comparison, modeled on the prostate biopsy simulator study by Lampotang et al. (2024) at UF's CSSALT. Participants will be volunteer anesthesiology residents and attendings. We're still confirming some design choices before it goes to the IRB.",
      },
      {
        label: "Session",
        text: "A session takes about 55 minutes. Participants do five scored placements without training aids and get feedback. Then they practice for 20 minutes with the aids on, and finish with five more scored placements without them.",
      },
      {
        label: "Measurements",
        text: "Our primary outcome is how far the needle tip is from an expert-defined target when the participant says it's placed. We'll also look at success rate, skin punctures, time, needle path length, angle error, confidence, and a 31-item questionnaire adapted from MiSSES.",
      },
      {
        label: "Analysis",
        text: "I'll average the log deviations within each participant, compare before and after with a paired t-test, and compare residents with attendings using Welch's t-test. There's no control arm, so we can show that people improved after training, but not that the training aids were the reason.",
      },
      {
        label: "Planning simulations",
        text: "To set the sample size, I tested the analysis on simulated data in Python. The effect size and variance are borrowed from the prostate biopsy study, and we'll replace them after a pilot with 3–5 people.",
      },
      {
        label: "Earlier work",
        text: "Before this, the team worked with transplant surgeons to build a 3D box trainer for kidney transplantation. I co-authored a 2025 presentation of its controlled study and a 2026 BMES poster on the study protocol. We've also built simulators for liver transplantation and infant IV placement.",
      },
    ],
    contributions: [
      "Study design, session plan, analysis, and writing for the caudal block study",
      "Planning simulations and the analysis pipeline in Python",
      "First author of the BMES 2026 poster",
      "IRB applications, protocols, and statistical analysis plans across the team's studies",
    ],
    outcomes: [
      {
        value: "85%",
        label: "Planned power",
        text: "With 34 residents (30 completing) and 10 attendings, we have 85% power to detect a 25% reduction in deviation. That relies on borrowed variance, so we'll recheck it after the pilot.",
      },
      {
        value: "11–24%",
        label: "False positives avoided",
        text: "In the planning simulations, treating every placement as independent gave false positives 11–24% of the time, when it should be 5%. So the analysis counts each participant once.",
      },
      {
        label: "Next steps",
        text: "The simulator team at CSSALT is going to add a locked test mode and a data export. After that, pediatric anesthesiologists will define the target point. Then we'll run the pilot, submit to the IRB, and start recruiting.",
      },
    ],
    status: "The design is done. The pilot and IRB submission are waiting on the simulator's test mode and data export.",
    tools: ["Study design", "Power analysis", "Monte Carlo simulation", "Python", "IRB protocols", "Statistical analysis plans"],
  },
  {
    slug: "parkinsons-immunotherapy",
    line: "A systematic review of active, passive, and cell-based immunotherapies. I'm the lead author.",
    caseStudy: false,
    title: "Immunotherapy in Parkinson's disease",
    area: ["Neuroimmunology", "Translational"],
    lab: "Vedam-Mai Lab",
    org: "University of Florida",
    period: "Sept 2025 – Present",
    role: "Undergraduate Research Assistant and lead author",
    summary:
      "I'm the lead author of a systematic review of immunotherapy for Parkinson's disease. I designed the search strategy, and I screen the studies, extract the data, and pull together the evidence on active, passive, and cell-based treatments. I also analyze immune marker and gut microbiome data to see how T-cell responses and inflammation along the gut–brain axis relate to disease progression.",
    tools: ["Systematic review", "Data analysis", "Visualization"],
  },
];

// Class modeling project, finished Dec 2026. Source: the team's final industry white paper (Milestone 4,
// Dec 2, 2026) and its contribution matrix.
export const MODELING_FEATURE = {
  slug: "in-stent-restenosis",
  caseStudy: true,
  title: "In-stent restenosis in oversized nitinol stents",
  area: ["Mechanobiology", "Computational modeling"],
  lab: "Quantitative Physiology, team of 5",
  org: "University of Florida",
  period: "Aug – Dec 2026",
  role: "Clinical problem, physiology, and methods lead",
  question:
    "How much can you oversize a self-expanding stent before its outward force makes the artery narrow again?",
  summary:
    "After an artery is stented it can narrow again, because smooth muscle cells multiply and lay down new tissue. That's called restenosis. We adapted a published model of coronary healing (Escuer et al., 2019) to the self-expanding nitinol stents used in the leg, which keep pushing on the artery wall for months. We calibrated the model only on normally sized stents in pigs. For oversized ones it predicted 69% narrowing, and the measured value was 64%. We wrote the final white paper for a stent manufacturer's design team, with Medtronic's EverFlex stent as the case.",
  problem:
    "Peripheral artery disease affected an estimated 237 million adults worldwide in 2015. Nitinol stents hold the superficial femoral artery open, but new tissue narrows it again within about a year in 19–37% of cases. The stents are made slightly larger than the artery. But the artery tapers, so a long stent that fits the upper end is more oversized at the lower end. In one study the stent-to-artery ratio averaged 1.30 at the top and 1.53 at the bottom, and by about 10 months the bottom had narrowed more (49.5%, compared with 36.9%). The original coronary model only covers the one-time injury from a balloon-expanded stent.",
  approach: [
    {
      label: "Base model",
      text: "The Escuer model tracks injury, growth factors, MMP, collagen, smooth muscle cells, and endothelium across the artery wall. We cut it down to one dimension with 40 rings, which leaves 241 coupled ODEs, and solved them in SciPy. We kept all 29 healing rate constants.",
    },
    {
      label: "Injury",
      text: "We set the initial injury from the Schwartz score measured in the pig study, which grades how deeply the struts cut into the wall. The injury is worst at the inner surface and falls linearly to zero at a depth set by the score.",
    },
    {
      label: "Outward force",
      text: "We treated the stent as a spring that stops pushing at its nominal diameter. Laplace's law converts its force and the blood pressure into wall stress. A push signal rises from 0 at three times normal stress to 1 at 8.1 times, averaged over a 120/80 heartbeat. As the stent opens, with a 240-day time constant fit to patient data, the signal fades.",
    },
    {
      label: "Coupling",
      text: "We tried two ways of connecting the push signal to the biology. Treating it as added injury predicted only 26% narrowing, so we dropped that one. Letting it drive the switch of smooth muscle cells into their growth state matched the data.",
    },
    {
      label: "Calibration",
      text: "We fit a single gain on collagen so that the control pigs matched their measured 5.37 mm² of new tissue at 30 days. Then we held it fixed for every other case.",
    },
    {
      label: "Validation",
      text: "First we checked the base model against the published coronary result. Then we made a blind prediction for the oversized pigs and repeated it with a 2D model of each strut. We also compared the model with patient data and ran 999 Monte Carlo simulations over 13 uncertain inputs.",
    },
  ],
  contributions: [
    "Defined the clinical problem and its physiology",
    "Connected the stent's outward force to smooth muscle cell switching and tissue growth",
    "Led and wrote the methods section of the white paper",
    "Reviewed and edited the full report",
  ],
  outcomes: [
    {
      value: "69%",
      label: "Blind prediction",
      text: "Predicted narrowing in the oversized pigs at 4 weeks. Li et al. measured 64% (95% confidence interval 53–76%). If we turn the push off, the model predicts 40%, the same as for normal sizing. Ninety percent of the Monte Carlo predictions fell between 39% and 81%.",
    },
    {
      value: "1.30×",
      label: "Onset of extra growth",
      text: "For a 120 kPa stent at normal blood pressure, extra growth begins at 1.30 times the artery's diameter. Across the uncertain inputs that limit runs from 1.16× to 1.52×, and in 76% of runs it's below the usual 1.4× guideline.",
    },
    {
      value: "1.52×",
      label: "With half the stiffness",
      text: "You can oversize a softer stent further. Halving the stiffness raises the limit to 1.52×, and doubling it drops the limit to 1.21×.",
    },
    {
      value: "1.22×",
      label: "At high blood pressure",
      text: "The limit drops to 1.26× at 140/90 and 1.22× at 160/100.",
    },
    {
      value: "24.8%",
      label: "Check on the base model",
      text: "This is the narrowing at 300 days in our version of the coronary case. The published model reports about 25%.",
    },
    {
      label: "Growth over time",
      text: "The stent's push reaches zero by about day 154, and new tissue levels off near 10 mm² after three months. Most of the extra growth happens in those first months.",
    },
    {
      label: "Limitations",
      text: "The 2D model predicts more narrowing (87%) at the same sizing limit. For patients, the model gets it right that the lower end of a long stent narrows more, but it underestimates by how much. It represents a healthy pig artery, with no plaque.",
    },
    {
      label: "Recommendations",
      text: "We suggested measuring the outward force of the company's 4.5–7.5 mm femoral stents, then running a pig study at 1.2×, 1.35×, and 1.5× with histology at 4 weeks and 3 months. If both support the limit, a lower-force or tapered stent is worth considering for long lesions. Clinical sizing shouldn't change before then.",
    },
  ],
  status: "We finished this in December 2026.",
  tools: ["Python (SciPy)", "ODE modeling", "Parameter calibration", "Monte Carlo simulation", "Sensitivity analysis", "Technical writing"],
  figure: "isr-sizing-map",
  secondaryFigure: ["isr-blind-test", "isr-neointima", "isr-blood-pressure"],
};

// Teaching demo built for the MAP 4314 instructor, in the planning stage. Source: the team's design and
// prototyping plan (Oct 2026).
export const DUFFING_FEATURE = {
  slug: "duffing-oscillator",
  caseStudy: true,
  title: "Tabletop Duffing oscillator for teaching chaos",
  area: ["Nonlinear dynamics", "Hardware prototyping"],
  lab: "Dynamical Systems and Chaos (MAP 4314)",
  org: "University of Florida",
  period: "Oct 2026 – Present",
  role: "Team member and co-author of the design plan",
  summary:
    "We're designing a classroom demo for Dynamical Systems and Chaos (MAP 4314). Two magnets pull on a thin steel beam while its base is shaken. Each parameter of the Duffing equation gets its own knob, and a laptop plots the numerical solution over the motion we measure.",
  problem:
    "Most students meet bifurcations and chaos as phase portraits on a slide. The professor asked for something that fits on a table, needs no utilities, and lets students change a parameter and compare the motion with the numerical solution. We looked at a Hopf circuit, a flutter reed, a Watt governor, and a pendulum. The Duffing oscillator covers the most course material, so we went with that.",
  approach: [
    {
      label: "Model",
      text: "The beam tip follows the forced Duffing equation, ẍ + δẋ + αx + βx³ = γ cos ωt. Magnet spacing sets α, an eddy-current brake sets the damping δ, and the drive sets the amplitude γ and frequency ω. We'll calibrate them from equilibrium positions, ring-down tests, and an accelerometer on the base.",
    },
    {
      label: "Hardware",
      text: "A spring-steel beam is clamped to a heavy base, with two neodymium magnets on a lead-screw slide and a metal brake plate near the tip. The drive worries us most, because the beam's natural frequency is probably between a few hertz and 15 Hz. Our first bench test will compare a voice-coil shaker with a servo-driven Scotch yoke.",
    },
    {
      label: "Electronics",
      text: "A microcontroller generates the drive signal and samples a Hall sensor at the tip and an accelerometer on the base. A PI loop holds the base acceleration at the commanded value.",
    },
    {
      label: "Software",
      text: "A Python app shows live plots, the ODE solution, Poincaré sections, and a bifurcation diagram built from an amplitude sweep. A simulated device lets us work on it before the hardware is ready.",
    },
    {
      label: "Testing",
      text: "We have ten tests planned. They cover sensor calibration, ring-down fits, frequency and amplitude sweeps, comparison with the model, an hour-long endurance run, a classroom rehearsal, and a safety review.",
    },
  ],
  contributions: [
    "Co-wrote the design and prototyping plan",
    "Matched each hardware control to a parameter of the Duffing equation and planned how to identify it from data",
  ],
  outcomes: [
    {
      label: "Range of behavior",
      text: "Show at least three different behaviors in one class, from motion in a single well to period doubling and chaotic hopping between wells.",
    },
    {
      label: "Agreement with the model",
      text: "Match the simulation to within about 10% in periodic regimes. For chaotic motion, we'll compare Poincaré sections.",
    },
    {
      label: "Ease of use",
      text: "Someone who didn't build it should be able to set it up in about 10 minutes.",
    },
    {
      label: "Extension",
      text: "Feed velocity back through the drive to produce a Hopf bifurcation.",
    },
  ],
  status: "The design is written. The drive is the first thing we'll build and test.",
  tools: ["Python", "SciPy", "PySide6 / pyqtgraph", "C++ firmware", "Teensy or STM32", "Hall and MEMS sensors"],
};

// SCUDEM 2025 entry (Outstanding award). Sources: our written report and the
// follow-up paper, both in public/papers/, and the MathWorks student
// competition winners page. The paper revisits the competition entry and finds
// that its "more models, less drift" result came from each added model also
// adding training data, so the outcomes below report both.
export const SCUDEM_FEATURE = {
  slug: "ai-model-collapse",
  caseStudy: true,
  title: "AI Ouroboros: Modeling Model Collapse in Generative AI",
  area: ["Stochastic modeling", "Markov chains"],
  lab: "SCUDEM 2025 and follow-up paper",
  org: "University of Florida team",
  period: "2025 – 2026",
  role: "Team member and co-author",
  badge: "Outstanding award",
  question:
    "If many AI models retrain on a mix of human data and each other's output, do they degrade more slowly than one model would alone?",
  summary:
    "For SCUDEM 2025, our team modeled the early and late stages of AI model collapse and received an Outstanding award, the competition's highest level. Afterward we went back and wrote a paper, now under review, that derives how both models behave and checks that against simulation. It turned out our original conclusion was wrong. Adding models had seemed to slow collapse, but only because each new model also brought more training data.",
  problem:
    "Shumailov et al. (2024, Nature) showed that a model trained repeatedly on its own output first loses rare events and eventually collapses to a narrow spike. In practice, new models learn from human data mixed with the output of many other models, and it wasn't clear what that variety does.",
  approach: [
    {
      label: "Early-stage model",
      text: "Each AI's output is a probability distribution over 500 categories. Every generation, the models retrain on samples from a mix of human data and their own average output. Each generation depends only on the one before it, so this is a Markov-type process.",
    },
    {
      label: "Measuring drift",
      text: "Over 40 generations, we tracked KL divergence from the human distribution and how much of its tail survived. We varied the number of models (1, 3, or 5) and the share of AI-generated data.",
    },
    {
      label: "Late-stage model",
      text: "Tasks follow a binomial distribution, and the complexity within each task is geometric. The models sample synthetic data, refit by maximum likelihood, and feed the result back into the task distribution. With a single model, it collapsed to a spike within 10 generations, which agrees with Shumailov et al.",
    },
    {
      label: "Follow-up analysis",
      text: "For the paper we rebuilt the simulations in Python and derived closed-form results using Markov chains, KL divergence, Jensen's inequality, and the Wright–Fisher model of genetic drift. With no human data, our early-stage model is exactly the Wright–Fisher model.",
    },
    {
      label: "Corrections",
      text: "Our main results came down to two choices in the original code. Smoothing pushed probability toward rare categories, which made the tail look like it was growing. And each model we added brought its own training samples. Without the smoothing, the tail goes back to its human share (a ratio of 0.96 to 1.01).",
    },
  ],
  contributions: [
    "Co-developed both models and their MATLAB simulations",
    "Ran the Monte Carlo experiments on drift and tail coverage",
    "Co-wrote the competition report with Pranav Kulkarni",
    "Co-authored the follow-up paper",
  ],
  outcomes: [
    {
      value: "Outstanding",
      label: "SCUDEM 2025",
      text: "This is the highest award level. We're listed on MathWorks' student competition winners page.",
    },
    {
      value: "0.090",
      label: "Drift with 1, 3, 10, or 30 models",
      text: "When we held the synthetic data at 12,000 samples in total, with 90% of the mix AI-generated, drift settled at 0.090 ± 0.001 no matter how many models there were. In our competition runs, where each model added data, five models drifted about 45% less than one (0.15 compared with 0.28).",
    },
    {
      value: "78%",
      label: "Rare categories retained",
      text: "After 60 generations with 90% AI-generated data, the models still produced 78% of rare categories. With no human data, they produced 12%.",
    },
    {
      value: "9×",
      label: "Bias amplification",
      text: "Feedback multiplies a model's bias by α/(1 − α), where α is the AI-generated share. At 90%, that's nine times. Adding models only reduces the errors that are independent between them.",
    },
    {
      label: "Effect of sharpening",
      text: "Sampling at a temperature of 0.9 or 0.8 cut the tail to 0.17 and 0.12 of its human share and raised drift more than tenfold. At 90% AI-generated data, fresh human data didn't prevent this.",
    },
    {
      label: "Late-stage collapse",
      text: "With half the data AI-generated, the task distribution collapsed to spikes at the trained tasks, usually within 30 generations.",
    },
    {
      label: "Conclusion",
      text: "What matters most is how much new human data comes in each generation, and whether the models make different mistakes. The number of models does little by itself. We presented this work at UF's Undergraduate Mathematics Research Symposium in April 2026.",
    },
  ],
  links: [
    { label: "Read the paper (PDF, under review)", href: "/papers/ai-ouroboros-model-collapse.pdf" },
    { label: "Read the competition report (PDF)", href: "/papers/scudem-2025-ai-model-collapse.pdf" },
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
  caseStudy: true,
  title: "CANOPY, a model of cooperative foraging",
  area: ["Agent-based modeling", "Differential equations"],
  lab: "SCUDEM XI 2026, Problem B",
  org: "University of Florida team",
  period: "2026",
  role: "Team member, with Yansheng Luo and Pranav Kulkarni",
  badge: "Outstanding award",
  question:
    "Two animals forage together and can call to each other. How much do distance, communication, and honesty change how much they eat?",
  summary:
    "CANOPY simulates two spider monkeys looking for fruit in a forest and calling to each other about what they find. In our experiments, how far apart they stayed mattered far more for food intake than anything they said. The project received an Outstanding award, given to 12 of the 71 teams that entered.",
  problem:
    "The competition asked for a model of two animals that forage together and can communicate, with varying amounts, detail, and accuracy, including deliberate lies. If the pair spreads out, they cover more forest but have a harder time hearing each other. A call can also bring a partner to a tree the caller would rather keep. We based the model on a 2026 study of spider monkeys at Punta Laguna, Mexico (Ramos-Fernandez et al., *npj Complexity*), which found that a pair shares information best when their core ranges overlap by about a third.",
  approach: [
    {
      label: "Forest",
      text: "We placed fruit trees in clumps across an 800 m square, and gave a few of them very large crops. An ODE describes ripening, rotting, and feeding on each tree. The dry season has fewer, patchier trees with shorter ripening windows.",
    },
    {
      label: "Foragers",
      text: "ODEs track each monkey's gut, energy, and average intake. A monkey leaves a tree when intake there falls below 80% of its average, following the marginal value theorem, and its memory of a tree fades over about a week.",
    },
    {
      label: "Movement",
      text: "Each monkey's position follows a stochastic differential equation with travel toward a goal, a spring between the pair, and random noise. While searching, they take Lévy-walk steps. We integrated all of it with Euler–Maruyama at one-minute steps.",
    },
    {
      label: "Calls and trust",
      text: "The chance of hearing a call falls with distance, to 50% at 200 m. Calls can carry several levels of detail, and noise or four kinds of lies can distort them. The listener checks each tip when it gets there and updates a Beta belief about how reliable its partner is.",
    },
    {
      label: "Experiments",
      text: "We ran ten experiments, each on 20 random forests over 60-day seasons. We used a genetic algorithm to evolve strategies over 30 generations. For sensitivity analysis, we ran 400 Latin hypercube parameter sets with a random forest, SHAP values, and Friedman's H².",
    },
    {
      label: "Reduced model",
      text: "Three ODEs describe the share of time spent searching, traveling, and feeding. They also give a threshold for whether calls alone could keep a pair fed.",
    },
  ],
  contributions: [
    "Co-developed the model and its Python code",
    "Wrote the team's guide to the equations and results",
    "Co-authored the presentation",
  ],
  outcomes: [
    {
      value: "Outstanding",
      label: "SCUDEM XI 2026",
      text: "This is the highest award level, and 12 of 71 teams received it.",
    },
    {
      value: "+15%",
      label: "Intake from spacing",
      text: "Staying about two hearing ranges apart raised intake by about 15%, whether or not they called.",
    },
    {
      value: "+3%",
      label: "Intake from calls",
      text: "A pair that called ate about 3% more than a silent pair. Knowing every tree perfectly would add 21–40%.",
    },
    {
      label: "Distance and accuracy",
      text: "The best spacing stayed at 2–2.5 hearing ranges whether calls were accurate, garbled, or dishonest. Most of the benefit came from just reporting food and the size of the tree.",
    },
    {
      label: "Deception",
      text: "A liar gained 4–5% and its partner lost 3–10%, but the pair as a whole lost at most 3%. When we let the monkeys choose, they almost always kept quiet rather than lie, and close kin stayed honest.",
    },
    {
      label: "Reduced model",
      text: "Across 320 runs, the three ODEs predicted the share of time spent feeding with a mean error of 0.004. The call threshold stayed between 0 and 0.09, far below the 1 needed for calls alone to sustain a pair.",
    },
    {
      label: "Limitations",
      text: "Daily travel (2.1–2.9 km) and seasonal range size agree with the field study. Core ranges in our model overlap about twice as much as the study's optimum, though, because both monkeys go back to the same sleeping site every night.",
    },
  ],
  links: [
    { label: "View the slides (PDF)", href: "/papers/scudem-2026-canopy-slides.pdf" },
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
    caseStudy: true,
    title: "Distal biceps tendon repair system",
    area: ["Medical device design", "Orthopedics"],
    lab: "Senior design, sponsored by CONMED",
    org: "University of Florida",
    period: "Aug 2026 – Present",
    role: "Team member (team of 8)",
    summary:
      "For senior design, eight of us are developing a distal biceps tendon repair system for CONMED. The repair uses a button on the far side of the radius and an interference screw. What we're adding is a drill bit with a clutch. It stops as it breaks through the bone, which keeps it away from the nearby nerve. We finished the design in the fall, and we'll build and test it in the spring.",
    problem:
      "When the distal biceps tendon tears from the radius, the elbow loses flexion and supination strength. In the usual single-incision repair, the surgeon drills through both walls of the bone and deploys a button on the far side, close to the posterior interosseous nerve (PIN). The PIN is injured in about 1.6% of repairs, and surgeons at every level of training plunge past the far wall. That button also gives the strongest fixation, so we wanted to keep it and make the drilling safer.",
    approach: [
      {
        label: "User needs",
        text: "We interviewed surgeons who perform the repair and ranked five priorities: strength under repeated loading, a low risk of nerve injury, correct tendon position, reliable confirmation that the implant is deployed, and minimal bone removal. In our traceability matrix, each one has a metric with marginal and ideal targets.",
      },
      {
        label: "Benchmarking",
        text: "In published cyclic tests, a cortical button held 440 N, a suture anchor 381 N, a bone tunnel 310 N, and an interference screw alone 232 N. Buttons placed inside the near cortex were safer for the nerve but displaced 4.2 mm and gapped 12.4 mm, beyond our 3 mm limit.",
      },
      {
        label: "Regulatory and IP",
        text: "Our implant would likely be a Class II device under 21 CFR 888.3040, cleared through a 510(k) with the Arthrex BicepsButton as predicate. The clutch bit may need its own clearance.",
      },
      {
        label: "Concepts",
        text: "We screened seven fixation concepts against the current button repair. All of them were safer for the nerve, but none was stronger. So we stopped working on the implant and turned to the drill. We adapted the clutch from cranial perforators, which stop turning when they break through the skull.",
      },
      {
        label: "Selection",
        text: "We scored three finalists on seven weighted criteria. The far-cortex button with a screw and clutch drill scored 26, ahead of dual unicortical buttons (21) and dual far-cortex buttons (15).",
      },
      {
        label: "Nerve clearance",
        text: "Published CT data place the far hole at least 5.7 mm from the PIN. A typical 4.2 mm freehand plunge leaves 1.5 mm, and our 2 mm limit leaves 3.7 mm. The button itself still deploys near the nerve, and in one study it touched the nerve in 6 of 12 cadavers. That's why its length and profile are part of our safety analysis too.",
      },
      {
        label: "Spring testing",
        text: "First we'll test whether the clutch stops at breakthrough, across at least three foam densities and several angles. To show a miss rate below 5% with 95% confidence, we need at least 59 trials without a miss. Then we'll test button deployment and load the full construct for 3,600 cycles at 50 N. If the clutch turns out to be unreliable, we'll fall back on dual unicortical buttons.",
      },
    ],
    specsIntro: "These are some of the targets from our traceability matrix and how we plan to check them. We haven't started testing.",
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
      "Co-wrote the needs statement and traceability matrix",
      "Set target specifications from the literature and standards",
      "Benchmarked existing repair constructs",
      "Reviewed IP and regulatory requirements",
    ],
    outcomes: [
      {
        value: "26 / 30",
        label: "Selected concept",
        text: "That's the decision matrix score for the far-cortex button, interference screw, and clutch drill. The concept keeps the strongest published fixation, and it has an existing 510(k) predicate.",
      },
      {
        value: "≥ 3.7 mm",
        label: "Nerve clearance",
        text: "This is the margin to the PIN we expect with a 2 mm plunge limit. A typical freehand plunge leaves 1.5 mm.",
      },
      {
        label: "Current state",
        text: "We've defined the requirements, the test methods, and four components: the clutch bit, the button, the screw, and the instructions for use. We haven't built or tested anything yet, so the clutch being safer is still a hypothesis.",
      },
      {
        label: "Open decisions",
        text: "We still have to decide whether to use a commercial or custom button, what the screw is made of and how big it is, how the surgeon confirms the button is seated, and whether the clutch responds to axial load or torque.",
      },
    ],
    status: "The fall design is done. We start prototyping and testing in the spring.",
    tools: ["Design controls", "FDA / ISO / ASTM standards", "Benchmarking", "Regulatory analysis", "Decision matrix", "Test planning"],
    figure: "biceps-prototype",
  },
  {
    slug: "pediatric-crutch",
    caseStudy: true,
    title: "Height-adjustable pediatric crutch",
    area: ["CAD", "Technical drawing"],
    lab: "CAD final project, BME 3012",
    org: "University of Florida",
    period: "Oct 2025",
    role: "Individual project",
    summary:
      "I designed an axillary crutch in Onshape for children and shorter teenagers. It has 11 parts and a telescoping leg that locks with a pin. Every part has a dimensioned, toleranced drawing.",
    problem:
      "Kids outgrow fixed-length crutches. This one had to adjust across a range of heights, lock securely, and be documented well enough that someone could manufacture it.",
    approach: [
      {
        label: "Sizing",
        text: "An axillary crutch should be about 77% of the user's height. This one adjusts from 1,023 mm to about 1,203 mm, which fits users from 1.33 to 1.56 m tall.",
      },
      {
        label: "Parts",
        text: "There's a forked upper frame, a lower frame and telescoping leg, a three-way connector, shoulder and hand rests, a floor cap, and three locking pegs. I chose aluminum alloy for the frame for its strength, weight, and corrosion resistance, and stainless steel for the pegs.",
      },
      {
        label: "Drawings",
        text: "Each part has a multiview drawing with general tolerances. The peg holes and the bore for the sliding leg are held to ±0.01 mm, since each peg has to pass through both frames.",
      },
      {
        label: "Assembly",
        text: "Slider mates move the leg and the pegs. I limited the travel to 47–230 mm, so the leg reaches every pin hole and stops there.",
      },
    ],
    contributions: [
      "Modeled all 11 parts and the assembly in Onshape",
      "Drew each part, with tolerances and material choices",
      "Wrote the technical report",
    ],
    outcomes: [
      {
        value: "≈ 180 mm",
        label: "Height adjustment",
        text: "It goes from 1,023 mm collapsed to about 1,203 mm extended, in pin-locked steps. You can also move the hand grip along the frame.",
      },
      {
        label: "Limitations",
        text: "Nothing holds the pegs in, so they would loosen with use. The rests aren't contoured, and I haven't simulated loads yet.",
      },
      {
        label: "Next steps",
        text: "I'd add a spring-loaded lock, retained pegs, and contoured grips, then use finite element analysis to cut weight.",
      },
    ],
    links: [{ label: "Read the report (PDF)", href: "/papers/crutch-cad-report.pdf" }],
    tools: ["Onshape", "Fusion 360", "Tolerancing", "Technical writing"],
    figure: "crutch-assembly",
    secondaryFigure: "crutch-drawing",
  },
  {
    slug: "prosthetic-hand",
    title: "EMG-controlled prosthetic hand",
    area: ["Embedded systems", "Assistive devices"],
    lab: "GRiP Gaming Team",
    period: "Aug 2023 – May 2024",
    summary:
      "We made a 3D-printed prosthetic hand for a child with a below-elbow amputation. I was on the circuits and software team. I helped develop the electronics and programmed the hand to close in response to EMG signals from the biceps.",
    tools: ["Arduino", "C++", "EMG sensors", "3D printing"],
  },
];

// COMAP MCM/ICM 2026, Problem A. Source: the team's paper.
export const MCM_FEATURE = {
  slug: "smartphone-battery",
  caseStudy: true,
  title: "A continuous-time model of smartphone battery drain",
  area: ["ODE modeling", "Uncertainty quantification"],
  lab: "2026 MCM/ICM, Problem A",
  org: "COMAP Mathematical Contest in Modeling",
  period: "2026",
  role: "Team member and co-author",
  badge: "Successful Participant",
  summary:
    "For the 2026 Mathematical Contest in Modeling, our team modeled a smartphone's battery level over a 16-hour day. The model ties drain to processor, network, and display use, and accounts for temperature, efficiency, and effective capacity. Our paper was recognized as a Successful Participant.",
  problem:
    "Phones usually estimate remaining battery by drawing a straight line forward, which is why yours can shut down sooner than the percentage suggests. The real drain depends on what the phone is doing and how warm the battery is, and those two affect each other.",
  approach: [
    {
      label: "Core equation",
      text: "We started with Coulomb counting: the state of charge changes with the current drawn, scaled by Coulombic efficiency and divided by effective capacity.",
    },
    {
      label: "Usage",
      text: "Total current is the sum of processor, network, and display draw, gated by whether the screen is on. We spread screen time at random between 07:00 and 23:00, and used truncated Fourier series for the processor and network loads.",
    },
    {
      label: "Feedback",
      text: "Newton cooling describes battery temperature, an Arrhenius model of SEI losses describes efficiency, and the Peukert effect reduces capacity at high current.",
    },
    {
      label: "Sensitivity",
      text: "We varied 22 parameters across 10⁴ Monte Carlo samples in UQLab and ranked them by their correlation with the final state of charge.",
    },
  ],
  contributions: [
    "Co-developed the ODE model and its MATLAB implementation",
    "Worked on the sensitivity analysis and time-to-empty simulations",
    "Co-wrote the paper",
  ],
  outcomes: [
    {
      label: "Main drivers",
      text: "Processor, network, and background load had the largest effect on the final charge. Screen brightness mattered less than we expected, and temperature acted mostly through efficiency and capacity.",
    },
    {
      label: "Shape of the curve",
      text: "During heavy use, the simulated charge falls in steep steps. That helps explain why phones sometimes shut down earlier than predicted.",
    },
    {
      label: "Recommendations",
      text: "Cutting background processing saves more than dimming the screen. A stable Wi-Fi connection helps too, because it avoids the repeated high-power periods that follow network activity.",
    },
    {
      label: "Recognition",
      text: "Successful Participant, MCM/ICM 2026.",
    },
  ],
  links: [{ label: "Read the paper (PDF)", href: "/papers/mcm-2026-smartphone-battery.pdf" }],
  tools: ["MATLAB", "ode45", "UQLab", "Monte Carlo simulation", "Sensitivity analysis"],
  figure: "mcm-sensitivity",
  secondaryFigure: "mcm-soc",
};

// MAP 4484 team project. Source: the class presentation.
export const SEATROUT_FEATURE = {
  slug: "seatrout",
  caseStudy: true,
  title: "A population model of Florida's Gulf spotted seatrout",
  area: ["Population modeling", "Parameter estimation"],
  lab: "MAP 4484, team of 3",
  org: "University of Florida",
  role: "Team member, with Pranav Kulkarni and Hiren Patel",
  question:
    "How has the Gulf spotted seatrout population changed since 2000, and what level of fishing would allow it to recover?",
  summary:
    "We fit population models to data from the Florida Fish and Wildlife Conservation Commission's 2024 stock assessment, which covers 2000 to 2023. We checked the fit against spawning stock biomass, forecast ten years ahead under different fishing rates, and proposed four management changes.",
  problem:
    "Spotted seatrout is one of Florida's most popular inshore fish. Nobody can count the population directly. Managers rely on indexes like catch per unit of effort and independent surveys, each on its own scale, and a model has to work out the population behind them.",
  approach: [
    {
      label: "Baseline",
      text: "The data are annual, so we started with a discrete logistic model with a term for harvest. We fit growth rate, carrying capacity, starting biomass, and catchability to the CPUE index with the Nelder–Mead method.",
    },
    {
      label: "Two indexes",
      text: "Next we took fishing mortality from the assessment and fit two independent indexes together, the MRIP catch rate and the FIM survey. That made our estimates of growth rate and carrying capacity more reliable.",
    },
    {
      label: "Age structure",
      text: "A second model separates juveniles and adults, with Beverton–Holt recruitment and natural and fishing mortality for each stage.",
    },
    {
      label: "Forecasts",
      text: "We projected the stock forward at the current fishing rate (0.27/yr), at 20% less and 20% more effort, and at F_MSY, the rate that gives the maximum sustainable yield.",
    },
  ],
  contributions: [
    "Co-developed both models in Python",
    "Co-wrote the parameter fitting, validation, and forecasts",
    "Co-authored the management proposals and presentation",
  ],
  outcomes: [
    {
      value: "≈ 10%",
      label: "Typical error",
      text: "That's compared with the assessment's spawning stock biomass, which we didn't use in fitting (log RMSE 0.095).",
    },
    {
      value: "0.119/yr",
      label: "Estimated F_MSY",
      text: "That's less than half the current fishing rate of about 0.27/yr.",
    },
    {
      label: "Forecasts",
      text: "At the current rate, the stock keeps declining. It also declines with 20% less effort. It only recovers when fishing is close to F_MSY.",
    },
    {
      label: "Proposed rules",
      text: "We proposed four changes: lower the Big Bend bag limit from 5 fish to 3, ban night fishing during the spring and summer spawning season, close key spawning grounds near grass flats, and allow 4 fish in deeper winter waters to offset the restrictions.",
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
  caseStudy: true,
  title: "Shot DNA, a statistical profile of NBA shooters",
  area: ["Sports analytics", "Statistical modeling"],
  lab: "Independent project",
  org: "R, Quarto, and D3",
  period: "2026",
  role: "Individual project",
  summary:
    "Shot DNA profiles NBA players by where they shoot, how difficult those shots are, and how often they make them. It uses every regular-season shot from 2009–10 through 2025–26, about 3.5 million in total. The project includes an interactive explorer, an article on Stephen Curry's 2015–16 season, and five analysis notebooks.",
  problem:
    "A shot chart shows you where a player's points come from. To compare players fairly, you also need a model of shot difficulty, a way to separate skill from noise, and a measure of similarity.",
  approach: [
    {
      label: "Expected field goals",
      text: "A logistic GAM predicts the chance of a make from distance, angle, and shot type. It includes a random effect for the shooter. I leave that out of the prediction, so what's left is the expectation for an average player. I validated it with five-fold cross-validation by game.",
    },
    {
      label: "Shotmaking",
      text: "This is effective field goal percentage above expectation, with a standard error and shrinkage toward the league average. Its split-half reliability over one season is 0.70. Shot location is above 0.92.",
    },
    {
      label: "Similarity",
      text: "I compare players by Euclidean distance across nine standardized features. A pair's score is the share of all pairs in the league that are farther apart.",
    },
    {
      label: "Archetypes",
      text: "I grouped players with k-means and checked the clusters with silhouette scores, bootstrap stability, and agreement with Ward clustering.",
    },
    {
      label: "Explorer",
      text: "A static D3 site covers every player with at least 300 shots in a season.",
    },
  ],
  contributions: [
    "Data pipeline from stats.nba.com",
    "Models for expected field goals, shotmaking, similarity, and clustering",
    "The article and analysis notebooks",
    "The interactive explorer and player cards",
  ],
  outcomes: [
    {
      value: "3.5M",
      label: "Shots analyzed",
      text: "Seventeen regular seasons, from 2009–10 through 2025–26.",
    },
    {
      value: "64",
      label: "Closest match to Curry, 2015–16",
      text: "Damian Lillard's similarity score out of 100. In 13 of Curry's 15 full seasons, the closest match scored 94 or higher. Most of the gap in 2015–16 comes from 85 shots taken from 28 feet and beyond.",
    },
    {
      label: "Bias in the data",
      text: "In older seasons, scorekeepers mostly wrote down a descriptive shot type when the shot went in. In 2009–10, the data has pull-up threes going in 72% of the time and plain jump shots 35%. I only use shot type from 2022–23 onward, where the effect is gone.",
    },
    {
      label: "Limitations",
      text: "Shot profiles don't separate into clean groups. I used six archetypes on the site because they're useful to readers, but three would be more stable.",
    },
  ],
  links: [
    { label: "Read the Curry article", href: "https://sharadrpatel.github.io/shot-dna/analysis/story.html" },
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
  caseStudy: true,
  title: "Collagen coating and the fibroblast-to-myofibroblast transition",
  area: ["Cell culture", "Tissue engineering"],
  lab: "Cell Engineering Lab (BME3323L)",
  org: "Team of 4, University of Florida",
  period: "Apr 2026",
  role: "Study design, cell culture, assays, and analysis",
  question:
    "Does a Type I collagen coating shift human dermal fibroblasts from dividing toward becoming myofibroblasts?",
  summary:
    "During wound healing, fibroblasts can become contractile myofibroblasts that produce α-smooth muscle actin (α-SMA). Our team spent four weeks testing whether a collagen-coated surface could encourage that change in human dermal fibroblasts, without added growth factors.",
  problem:
    "Soluble signals like TGF-β usually drive the transition. A surface coating could influence the cells without changing the culture medium. We set two success criteria before we started: at least 15% more α-SMA-positive cells and a doubling time at least 10% longer than in uncoated controls.",
  approach: [
    {
      label: "Cell culture",
      text: "We thawed, passaged, and seeded the cells using aseptic technique, counted them with a hemocytometer and trypan blue, and coated the experimental plates with Type I collagen (1:10 in PBS).",
    },
    {
      label: "Metabolic activity",
      text: "We ran AlamarBlue at three seeding densities in triplicate and reported percent reduction.",
    },
    {
      label: "Viability",
      text: "We stained live cells with calcein AM, dead cells with ethidium homodimer-1, and nuclei with Hoechst, then imaged them by fluorescence microscopy.",
    },
    {
      label: "Migration",
      text: "We imaged a scratch assay at 0, 8, 24, 32, and 48 hours to measure how fast it closed.",
    },
  ],
  contributions: [
    "Designed the study and its success criteria with the team",
    "Thawed, passaged, counted, and seeded cells",
    "Ran the AlamarBlue, live/dead, and scratch assays",
    "Analyzed the results and identified assay artifacts",
  ],
  outcomes: [
    {
      value: "2×",
      label: "Faster wound closure",
      text: "Our collagen-coated replicate closed at 2.51% per hour, and the uncoated control at 1.25%. A parallel collagen replicate was slower than both (0.49% per hour), so this needs more trials.",
    },
    {
      label: "Adhesion",
      text: "Cells on collagen formed a denser and more even layer than those on the uncoated control.",
    },
    {
      label: "Assay problems",
      text: "AlamarBlue was close to saturation at moderate densities, and one blank well read higher than a seeded well. We recommended seeding below 20,000 cells per well and avoiding bubbles in the blanks.",
    },
    {
      label: "Limitations",
      text: "Cells were still dividing strongly on collagen, so we didn't see the shift we expected. To test our success criteria properly, we'd need α-SMA immunofluorescence and doubling-time measurements. We proposed both as follow-up work.",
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
