window.UNIVERSITY_LAB_DEMO_DATA = {
  defaultTarget: "contractility",
  defaultSystem: "mouse",
  targets: {
    contractility: {
      label: "Actomyosin force generation",
      shortLabel: "Contractility",
      anchor: "2/3",
      anchorLabel: "Y-27632 samples without multicellular cables",
      evidence: "The paper reports multicellular cables in DMSO controls and no cables in 2 of 3 Y-27632-treated samples; blebbistatin-treated explants also showed less closure than DMSO controls.",
      plans: {
        mouse: {
          perturbation: "Vehicle, Y-27632, and blebbistatin across matched tail-somite stages",
          primary: "Time-resolved MNP-LNP closure distance plus cable frequency and length",
          orthogonal: "pMLC / F-actin imaging and an E12.5 fusion outcome",
          controls: "Within-litter vehicle, matched stage, viability stain, and blinded image scoring",
          decision: "Advance if both inhibitors reduce cable organization and closure without nonspecific tissue collapse",
          contribution: "Cathy adds a reproducible image-scoring and sample-tracking workflow that links dynamic phenotype to a later anatomical outcome."
        },
        human: {
          perturbation: "Titrated ROCK or myosin inhibition in an isogenic epithelial fusion assay",
          primary: "Junctional F-actin continuity and closure velocity",
          orthogonal: "Cell viability, pMLC abundance, and recovery after washout",
          controls: "Vehicle, dose series, washout rescue, and a non-fusing epithelial control",
          decision: "Advance only if closure and cable continuity change before viability or global epithelial integrity",
          contribution: "Cathy adds dose-response design, imaging QC, and an analysis plan that separates a mechanical phenotype from toxicity."
        }
      }
    },
    p120: {
      label: "p120-catenin junctional reinforcement",
      shortLabel: "p120 stabilization",
      anchor: "8/8",
      anchorLabel: "K401M/f conditional mutants with cleft lip",
      evidence: "Among the tested p120-catenin molecular-function alleles, the K401M/f conditional genotype - affecting cadherin binding - showed cleft lip in 8 of 8 embryos.",
      plans: {
        mouse: {
          perturbation: "Compare K401M/f with RhoA- and Kaiso-function alleles in the Crect domain",
          primary: "Junctional E/P-cadherin intensity and multicellular cable organization",
          orthogonal: "Closure kinetics followed by E12.5 cleft penetrance",
          controls: "Littermate controls, identical antibody settings, stage matching, and genotype-blinded analysis",
          decision: "Prioritize stabilization if junction loss tracks cable disorganization before overt tissue failure",
          contribution: "Cathy adds an integrated imaging-to-genotype table and a pre-specified analysis linking molecular, dynamic, and anatomical levels."
        },
        human: {
          perturbation: "Engineer a cadherin-binding-deficient CTNND1 allele with an isogenic correction",
          primary: "Cadherin residence at junctions and epithelial boundary cohesion",
          orthogonal: "F-actin cable continuity, CTNND1 abundance, and rescue by corrected allele",
          controls: "Parental, mock-edited, corrected, and differentiation-matched clones",
          decision: "Advance if the variant lowers junctional cadherin and fusion performance with isogenic rescue",
          contribution: "Cathy adds a clone-level QC and rescue framework that makes a variant-to-mechanism claim testable."
        }
      }
    },
    dosage: {
      label: "Combined E/P-cadherin dosage",
      shortLabel: "Cadherin dosage",
      anchor: "4/9",
      anchorLabel: "compound Cdh3/Cdh1 mutants with cleft lip",
      evidence: "Cleft lip was reported in 4 of 9 Cdh3+/−; Cdh1f/f; CrectTg/0 embryos, whereas a different E/P-cadherin dosage combination did not show cleft lip.",
      plans: {
        mouse: {
          perturbation: "Stage an allelic dosage series with a mild contractility challenge",
          primary: "E- plus P-cadherin junctional abundance and fusion-zone cable architecture",
          orthogonal: "Closure kinetics and unilateral/bilateral cleft scoring",
          controls: "Single-cadherin losses, compound alleles, vehicle, and identical stage windows",
          decision: "Advance the genotype that reveals impaired force transmission without catastrophic early epithelial failure",
          contribution: "Cathy adds a factorial sample plan that separates cadherin identity, total dosage, and contractility stress."
        },
        human: {
          perturbation: "CRISPRi titration of CDH1 and CDH3 singly and together",
          primary: "Fusion efficiency across measured E/P-cadherin abundance",
          orthogonal: "Junctional tension proxy, morphology, and viability",
          controls: "Non-targeting guides, single-gene series, dual-gene series, and rescue constructs",
          decision: "Advance if combined partial reduction impairs fusion more than either matched single reduction",
          contribution: "Cathy adds a transparent two-factor design and analysis that tests cooperation without inventing a continuous biological threshold."
        }
      }
    },
    variants: {
      label: "Human cleft-lip variant triage",
      shortLabel: "Human variants",
      anchor: "21",
      anchorLabel: "rare protein-altering CDH3 variants reported",
      evidence: "The study reports rare protein-altering variants across CTNND1 (22), CDH1 (20), CDH3 (21), MYH9 (28), and MYH10 (24), motivating functional rather than count-based prioritization.",
      plans: {
        mouse: {
          perturbation: "Select one conserved high-priority variant for a focused knock-in pilot",
          primary: "Fusion-zone cadherin / actomyosin phenotype at matched embryonic stage",
          orthogonal: "Closure dynamics and E12.5 craniofacial anatomy",
          controls: "Wild type, editing control, known mechanistic allele, and independent founder validation",
          decision: "Advance only if the variant reproduces a pathway-specific junction or force phenotype",
          contribution: "Cathy adds a variant-to-assay crosswalk that chooses the experiment by predicted molecular function, not variant count."
        },
        human: {
          perturbation: "Introduce prioritized CDH3, CTNND1, or MYH9/10 variants into isogenic iPSCs",
          primary: "Variant-specific junctional adhesion or actomyosin phenotype",
          orthogonal: "Fusion performance, transcript/protein abundance, and corrected-clone rescue",
          controls: "Parental, mock-edited, corrected, and benign-variant comparators",
          decision: "Advance a variant only when molecular phenotype, fusion defect, and isogenic rescue agree",
          contribution: "Cathy adds a reproducible prioritization and validation workflow spanning computational triage, cell culture, imaging, and molecular assays."
        }
      }
    }
  }
};
