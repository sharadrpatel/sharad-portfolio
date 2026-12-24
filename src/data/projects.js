// Smaller projects, shown as the last rows of the Projects section.

export const PROJECTS = [
  {
    id: "neural-network",
    title: "Neural network from scratch",
    context: "Independent project",
    text: "A feedforward network written in NumPy without a deep learning library, including forward propagation, backpropagation, and mini-batch gradient descent. I trained it on the MNIST handwritten digits and tracked training and validation loss and accuracy.",
  },
  {
    id: "review-bias",
    title: "Reviewer bias in club applications",
    context: "Data analysis",
    text: "An analysis of several years of applications to a student organization, looking at what predicted acceptance and whether the order of review affected decisions. I built scoring dashboards and recommended a blinded first round, balanced reviewer assignments, and calibration sessions for reviewers.",
  },
  {
    id: "connections",
    title: "Connections word game",
    context: "Web app",
    text: "A full-stack version of the NYT Connections puzzle with animated tiles, guess tracking, and a global leaderboard that saves scores between sessions.",
    link: { label: "Code on GitHub", href: "https://github.com/sharadrpatel/BKST_NYC" },
  },
];
