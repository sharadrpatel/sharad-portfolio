// Smaller projects, shown as the last rows of the Projects section.

export const PROJECTS = [
  {
    id: "neural-network",
    title: "Neural network from scratch",
    context: "Independent project",
    text: "I wrote a feedforward network in NumPy, without a deep learning library, and coded the forward propagation, backpropagation, and mini-batch gradient descent myself. I trained it on the MNIST handwritten digits and tracked loss and accuracy on the training and validation sets.",
  },
  {
    id: "review-bias",
    title: "Reviewer bias in club applications",
    context: "Data analysis",
    text: "I went through several years of applications to a student organization to see what predicted acceptance, and whether the order they were reviewed in changed the decision. I built scoring dashboards and recommended a blinded first round, balanced reviewer assignments, and calibration sessions for reviewers.",
  },
  {
    id: "connections",
    title: "Connections word game",
    context: "Web app",
    text: "My full-stack version of the NYT Connections puzzle, with animated tiles, guess tracking, and a global leaderboard that saves scores between sessions.",
    link: { label: "Code on GitHub", href: "https://github.com/sharadrpatel/BKST_NYC" },
  },
];
