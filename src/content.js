// All public-facing text lives here so future researchers can revise content without editing components.
export const content = {
  course: "Computing, Ethics, & Society",
  title: "What Fed the Model?",
  subtitle: "A Public Guide to the Hidden Ethics of AI Training Data",
  intro:
    "Generative AI may appear to learn automatically from 'the internet,' but every training dataset reflects decisions about whose knowledge is collected, whose labor is involved, what is removed, and what remains hidden. This guide helps you examine the social lifecycle behind foundation models.",
  theory: ["Visibility", "Critical understanding", "Informed action", "Public accountability"],
  nav: [
    { href: "#roles", label: "Roles" },
    { href: "#lifecycle", label: "Lifecycle" },
    { href: "#case", label: "Case" },
    { href: "#comparison", label: "Evidence" },
    { href: "#finish", label: "Summary" },
  ],
  evidencePolicy: {
    statement:
      "This guide distinguishes between what a company reports, what independent evidence supports, what is disputed, and what is not publicly known.",
    notes: [
      "Lack of public evidence is not proof of wrongdoing.",
      "Transparency is not the same as ethical performance.",
      "Different workers, companies, and national contexts should not be treated as uniform.",
      "The guide organizes evidence and questions rather than acting as a final ethical judge.",
    ],
  },
  roles: [
    {
      id: "everyday",
      title: "Everyday user",
      description: "I use AI for writing, searching, school, work, or daily tasks.",
      personalIntro:
        "You may want to focus on privacy, retention, vague safety claims, and why individual caution cannot replace institutional responsibility.",
      learning: [
        "How personal or sensitive information may enter AI systems",
        "How to question vague privacy and safety claims",
        "Why individual caution is not a substitute for company responsibility",
      ],
      actions: [
        "Avoid entering unnecessary sensitive information",
        "Review data-retention and privacy policies",
        "Discuss responsible AI use in schools, workplaces, and families",
        "Support stronger institutional safeguards",
      ],
    },
    {
      id: "creator",
      title: "Creator",
      description: "I produce writing, art, code, music, research, or other online content.",
      personalIntro:
        "You may want to examine provenance, consent, compensation, opt-out systems, and what removal can or cannot repair.",
      learning: ["Data provenance", "Licensing", "Consent", "Compensation", "Opt-out and removal mechanisms"],
      actions: [
        "Review platform and licensing terms",
        "Document where work is published",
        "Explore relevant opt-out tools",
        "Share information through creator communities or professional associations",
        "Support collective licensing and disclosure efforts",
      ],
    },
    {
      id: "technical",
      title: "Student, researcher, or technical practitioner",
      description: "I study, evaluate, research, or build AI systems.",
      personalIntro:
        "You may want to spend extra time with dataset documentation, contamination, memorization, auditing, and unlearning.",
      learning: [
        "Dataset documentation",
        "Filtering",
        "Deduplication",
        "Benchmark contamination",
        "Auditing",
        "Memorization",
        "Machine unlearning",
      ],
      actions: [
        "Read model cards and dataset documentation critically",
        "Report dataset and benchmark limitations",
        "Include data governance in research design",
        "Avoid treating ethics as a post-deployment add-on",
        "Advocate for stronger documentation and external review",
      ],
    },
    {
      id: "policy",
      title: "Citizen or policymaker",
      description: "I am interested in public policy, regulation, or institutional accountability.",
      personalIntro:
        "You may want to track the difference between transparency, verification, labor protection, removal, and remedy.",
      learning: [
        "Differences between transparency and verified accountability",
        "Standardized disclosure",
        "Independent auditing",
        "Labor protections",
        "Removal and remedy",
      ],
      actions: [
        "Support standardized reporting requirements",
        "Ask who verifies company claims",
        "Promote worker protections and meaningful complaint mechanisms",
        "Treat training-data governance as an institutional issue, not only consumer choice",
      ],
    },
  ],
  sharedResponsibility:
    "Individual action cannot replace corporate, labor, and regulatory responsibility.",
  lifecycle: [
    {
      id: "collection",
      order: "01",
      title: "Collection",
      technical:
        "Data may be gathered from public websites, books, code repositories, social platforms, licensed databases, user interactions, and synthetic material.",
      questions: [
        "Where did the material come from?",
        "Who made it available?",
        "Was its original context preserved?",
        "Whose knowledge is overrepresented or missing?",
        "Who benefits from turning it into training data?",
      ],
    },
    {
      id: "licensing",
      order: "02",
      title: "Licensing",
      technical:
        "Developers may rely on licenses, contracts, public accessibility, partnerships, or opt-out processes.",
      questions: [
        "Was permission meaningful?",
        "Was compensation provided?",
        "Could creators reasonably refuse?",
        "Is an opt-out process accessible and effective?",
        "Does public accessibility equal ethical authorization?",
      ],
    },
    {
      id: "filtering",
      order: "03",
      title: "Filtering",
      technical:
        "Automated systems and human reviewers may remove toxic, illegal, duplicated, private, or low-quality material.",
      questions: [
        "Who defines harmful, unsafe, or low-quality content?",
        "Do those definitions work across languages and cultures?",
        "Which communities may be disproportionately excluded?",
        "Who performs the filtering work?",
        "What errors or trade-offs remain?",
      ],
    },
    {
      id: "labeling",
      order: "04",
      title: "Labeling",
      technical: "Human workers may classify, rank, annotate, or evaluate content and model responses.",
      questions: [
        "Who performs the labor?",
        "Are workers employed directly or through subcontractors?",
        "What are their pay, protections, training, and appeal mechanisms?",
        "Why is this labor often absent from public accounts of AI?",
        "Who receives recognition for making the model useful or safe?",
      ],
    },
    {
      id: "auditing",
      order: "05",
      title: "Auditing",
      technical:
        "Models and datasets may be tested for bias, privacy leakage, memorization, harmful content, and benchmark contamination.",
      questions: [
        "Who chooses the metrics?",
        "Which communities and languages are included?",
        "Is the audit internal or independent?",
        "What harms cannot be captured by current benchmarks?",
        "Who can challenge the definition of success?",
      ],
    },
    {
      id: "documentation",
      order: "06",
      title: "Documentation",
      technical:
        "Companies may publish model cards, system cards, technical reports, policies, or transparency reports.",
      questions: [
        "What is publicly disclosed?",
        "Is the information detailed enough to evaluate?",
        "Is it a company claim or independently supported?",
        "What remains unknown, and why?",
        "Does disclosure create meaningful accountability?",
      ],
    },
    {
      id: "removal",
      order: "07",
      title: "Removal",
      technical:
        "A source file may be deleted, excluded from future training, or addressed through machine-unlearning methods.",
      questions: [
        "Who can request removal?",
        "Is the process practical and accessible?",
        "Does deleting the original file remove its influence from an already-trained model?",
        "How is removal verified?",
        "What remedy is available when removal is impossible?",
      ],
    },
    {
      id: "monitoring",
      order: "08",
      title: "Monitoring",
      technical:
        "Developers may track incidents, user reports, privacy risks, harmful behavior, and changes after deployment.",
      questions: [
        "Who can report harm?",
        "Are reports made public?",
        "What happens after a problem is identified?",
        "Can monitoring lead to correction, explanation, compensation, or policy change?",
        "Who remains responsible after deployment?",
      ],
    },
  ],
  recurringPrompts: [
    "Who decides?",
    "Who performs the work?",
    "Who benefits?",
    "Who bears the risk?",
    "Who can challenge the decision?",
  ],
  caseStudy: {
    title: "Publicly Available-But Available for What?",
    scenario:
      "A company collects millions of publicly accessible images for commercial model training. It offers an opt-out process, but creators must identify and submit every individual image they want removed. The company states that its data was legally accessible and filtered for safety.",
    question: "Which issue would you investigate first?",
    responseLabels: {
      matters: "Why that concern matters",
      reveals: "What it reveals",
      unresolved: "What it does not resolve",
      affected: "Who may be affected",
    },
    perspectivePrompt: "Now consider another perspective: what would change if you started from labor, remedy, or public accountability instead?",
    closing:
      "A technically valid process may still leave questions of legitimacy, labor, power, and remedy unresolved.",
    options: [
      {
        id: "access",
        label: "Whether the images were publicly accessible",
        matters: "Accessibility shapes the legal and technical story, but it is only the beginning of the ethical story.",
        reveals: "It shows how a company defines the boundary between public visibility and reusable training material.",
        unresolved: "It does not answer whether people expected commercial model training or had practical ways to refuse.",
        affected: "Creators, people depicted in images, platforms, and downstream users may all be affected.",
        stage: "Collection",
      },
      {
        id: "consent",
        label: "Whether creators had a meaningful opportunity to consent or refuse",
        matters: "Consent is weakened when refusal requires time, technical knowledge, and image-by-image labor.",
        reveals: "It exposes the power imbalance between large-scale collection and individual creators.",
        unresolved: "It does not settle questions about worker conditions, filtering accuracy, or model removal.",
        affected: "Independent artists, photographers, researchers, communities, and small organizations may be affected.",
        stage: "Licensing",
      },
      {
        id: "filtering",
        label: "Whether the filtering system was accurate",
        matters: "Filtering can reduce some harms while introducing exclusions, errors, or culturally narrow judgments.",
        reveals: "It shows that safety depends on definitions, reviewers, data quality, and auditability.",
        unresolved: "It does not answer whether the collection itself was legitimate or whether creators were compensated.",
        affected: "Moderators, marginalized communities, creators, and users who rely on safer systems may be affected.",
        stage: "Filtering",
      },
      {
        id: "compensation",
        label: "Whether creators or data workers were compensated",
        matters: "Commercial training may turn many people's creative and moderation labor into private value.",
        reveals: "It points to questions of recognition, bargaining power, and who profits from model capabilities.",
        unresolved: "Payment alone does not resolve privacy, consent, cultural context, or removal questions.",
        affected: "Creators, annotators, moderators, contractors, and companies building products may be affected.",
        stage: "Labeling",
      },
      {
        id: "removal",
        label: "Whether removal affects the already-trained model",
        matters: "Deleting a source can be different from removing its learned influence from a deployed model.",
        reveals: "It shows the gap between opt-out interfaces and technical or institutional remedy.",
        unresolved: "It does not establish whether the original collection or filtering was acceptable.",
        affected: "Requesters, model users, platform operators, and institutions responsible for remedy may be affected.",
        stage: "Removal",
      },
    ],
  },
  evidenceTypes: [
    { name: "Company-reported", description: "Information appears in a company's own public materials." },
    { name: "Independently supported", description: "Outside evidence supports the claim or practice." },
    { name: "Disputed", description: "Available sources or stakeholders disagree." },
    {
      name: "Not publicly disclosed",
      description:
        "This does not mean the practice did not occur. It means the available evidence is insufficient for public evaluation.",
    },
    { name: "Outdated information", description: "The information exists but may no longer describe current practice." },
  ],
  comparison: {
    disclaimer:
      "This sample demonstrates the comparison method and does not represent completed research about real companies.",
    developers: ["Developer A", "Developer B", "Developer C"],
    rows: [
      {
        stage: "Data sources",
        evidence: {
          "Developer A": "Company-reported",
          "Developer B": "Not publicly disclosed",
          "Developer C": "Outdated information",
        },
      },
      {
        stage: "Licensing",
        evidence: {
          "Developer A": "Disputed",
          "Developer B": "Company-reported",
          "Developer C": "Not publicly disclosed",
        },
      },
      {
        stage: "Filtering",
        evidence: {
          "Developer A": "Company-reported",
          "Developer B": "Company-reported",
          "Developer C": "Independently supported",
        },
      },
      {
        stage: "Data-worker conditions",
        evidence: {
          "Developer A": "Not publicly disclosed",
          "Developer B": "Disputed",
          "Developer C": "Company-reported",
        },
      },
      {
        stage: "Independent auditing",
        evidence: {
          "Developer A": "Not publicly disclosed",
          "Developer B": "Independently supported",
          "Developer C": "Disputed",
        },
      },
      {
        stage: "Documentation",
        evidence: {
          "Developer A": "Company-reported",
          "Developer B": "Outdated information",
          "Developer C": "Company-reported",
        },
      },
      {
        stage: "Removal mechanisms",
        evidence: {
          "Developer A": "Company-reported",
          "Developer B": "Not publicly disclosed",
          "Developer C": "Disputed",
        },
      },
      {
        stage: "Post-deployment monitoring",
        evidence: {
          "Developer A": "Outdated information",
          "Developer B": "Company-reported",
          "Developer C": "Not publicly disclosed",
        },
      },
    ],
  },
  layerLabels: [
    { key: "quick", label: "Quick explanation" },
    { key: "technical", label: "Technical detail" },
    { key: "ethical", label: "Why it matters ethically" },
    { key: "sources", label: "Sources and further reading" },
  ],
  concepts: [
    {
      title: "Benchmark contamination",
      quick: "A benchmark is contaminated when examples used for evaluation also appear in training data.",
      technical:
        "If a model has seen benchmark questions, scores may reflect memorization or exposure rather than general capability.",
      ethical:
        "Inflated evaluation can mislead schools, regulators, customers, and the public about what a system can reliably do.",
      sources: "See Deng et al. and broader model evaluation literature.",
    },
    {
      title: "Deduplication",
      quick: "Deduplication removes repeated or near-repeated items from a dataset.",
      technical:
        "Developers may compare hashes, embeddings, or similarity measures to reduce duplicate documents or images.",
      ethical:
        "The choice of what counts as duplicate can affect attribution, representation, privacy risk, and benchmark leakage.",
      sources: "See dataset documentation work such as Datasheets for Datasets and Data Cards.",
    },
    {
      title: "Memorization",
      quick: "Memorization occurs when a model can reproduce specific training examples.",
      technical:
        "Risks can be higher for rare, duplicated, sensitive, or highly structured material in training data.",
      ethical:
        "Memorization can expose private data, copyrighted material, or context that people did not expect to be replayed.",
      sources: "See privacy, extraction, and auditing research in machine learning.",
    },
    {
      title: "Synthetic-data feedback loops",
      quick: "Synthetic data is model-generated material used in later training or evaluation.",
      technical:
        "When model outputs become inputs for future models, errors, style biases, or missing perspectives can compound.",
      ethical:
        "Feedback loops can make data ecosystems less accountable by obscuring provenance and amplifying dominant patterns.",
      sources: "Use future verified sources before adding specific empirical claims.",
    },
    {
      title: "Machine unlearning",
      quick: "Machine unlearning aims to reduce or remove the influence of selected data from a trained model.",
      technical:
        "Approaches vary from retraining without data to approximate methods that adjust model behavior after training.",
      ethical:
        "A removal form is not enough if people cannot verify whether the model's learned behavior changed.",
      sources: "Use future verified sources before making claims about a specific provider's unlearning capability.",
    },
    {
      title: "Model cards and dataset documentation",
      quick: "Documentation formats describe a model or dataset's intended use, limits, data, and evaluation.",
      technical:
        "Examples include model cards, datasheets, data statements, data cards, and dataset nutrition labels.",
      ethical:
        "Documentation can support accountability, but only if it is specific, current, reviewable, and connected to remedies.",
      sources: "See Mitchell et al., Gebru et al., Bender and Friedman, Holland et al., and Pushkarna et al.",
    },
  ],
  workers: {
    intro:
      "Data annotators, content moderators, evaluators, and other data workers should be treated as knowledge producers, not only as victims or invisible labor. This prototype does not invent worker experiences or quotations.",
    placeholders: [
      {
        title: "Annotation practice",
        text: "Prototype placeholder-future versions should include material with permission and preserve the author's context.",
      },
      {
        title: "Moderation conditions",
        text: "Prototype placeholder-future versions should include material with permission and preserve the author's context.",
      },
      {
        title: "Evaluation expertise",
        text: "Prototype placeholder-future versions should include material with permission and preserve the author's context.",
      },
    ],
    questions: [
      "Why is some labor described as automation?",
      "Who receives credit for model capabilities?",
      "Who has the ability to describe working conditions publicly?",
      "What might company documentation leave out?",
    ],
  },
  fallbackConcepts: ["Collection", "Documentation", "Removal"],
  summary: {
    unresolved:
      "How can the public verify training-data claims without exposing private information, trade secrets, or worker risk?",
    collectiveAction: "Support standardized disclosure, independent review, labor protections, and meaningful remedies.",
    reflections: [
      "What became visible that you had not considered before?",
      "Whose labor or knowledge was missing from your previous understanding of AI?",
      "Which company claim would you now investigate more carefully?",
      "Who should hold the most responsibility for addressing these issues?",
    ],
  },
  referencesNote:
    "These entries are provided as editable references for the prototype. Placeholder links are intentionally used where exact URLs have not been verified.",
  references: [
    { title: "Ruha Benjamin, Race After Technology", url: "#" },
    { title: "Sasha Costanza-Chock, Design Justice", url: "#" },
    { title: "Stop LAPD Spying Coalition & Free Radicals, The Algorithmic Ecology", url: "#" },
    { title: "Gebru et al., Datasheets for Datasets", url: "#" },
    { title: "Bender & Friedman, Data Statements for Natural Language Processing", url: "#" },
    { title: "Holland et al., The Dataset Nutrition Label", url: "#" },
    { title: "Mitchell et al., Model Cards for Model Reporting", url: "#" },
    { title: "Pushkarna et al., Data Cards", url: "#" },
    { title: "Sambasivan et al., Data Cascades", url: "#" },
    { title: "Foundation Model Transparency Index", url: "#" },
    { title: "Data Workers' Inquiry", url: "#" },
    {
      title: "Deng et al., Investigating Data Contamination in Modern Benchmarks for Large Language Models",
      url: "#",
    },
  ],
};
