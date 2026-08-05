/**
 * Data store for Dr. Ashish Kumar Agrahari's Portfolio
 */

const portfolioData = {
    personalInfo: {
        name: "Ashish Kumar Agrahari, Ph.D.",
        title: "Senior Research Scientist & Postdoctoral Researcher",
        subtitle: "Computational Structural Biophysicist | Molecular Dynamics & Biomolecular Design Specialist",
        institution: "Clemson University, South Carolina, USA",
        emails: ["ashish07791@gmail.com", "akagrah@clemson.edu"],
        phones: ["+1-8647655535 (USA)", "+91-9043180430 (India)"],
        location: "Clemson University, South Carolina, USA",
        googleScholar: "https://scholar.google.com/citations?user=AshishAgrahari",
        linkedIn: "https://www.linkedin.com/in/ashish-kumar-agrahari",
        github: "https://github.com/ashish-agrahari",
        orcid: "https://orcid.org/0000-0000-0000-0000",
        bio: "Computational structural biophysicist working at the interface of statistical biophysics, molecular simulations, and molecular design. My research focuses on understanding how conformational dynamics regulate protein–protein interactions, intrinsically disordered proteins, and biomolecular self-assembly, and on translating mechanistic insights into rational peptide therapeutics, peptidomimetics, and computational protein engineering strategies.",
        stats: [
            { number: "22+", label: "Peer-Reviewed Publications" },
            { number: "₹60 Lakh", label: "DBT Research Grant" },
            { number: "9.00/10", label: "Ph.D. CGPA (VIT)" },
            { number: "10+", label: "Invited Talks & FDPs" }
        ]
    },

    researchInterests: [
        { title: "Computational Structural Biology", icon: "fas fa-atom", desc: "Deciphering 3D biomolecular structures and atomic-level dynamics." },
        { title: "Computational Protein Engineering", icon: "fas fa-dna", desc: "Rational design of novel protein analogs, peptides, and stable folds." },
        { title: "Molecular Dynamics & Enhanced Sampling", icon: "fas fa-microscope", desc: "MD, REMD, DMD, and Steered MD simulations for large-scale conformational landscapes." },
        { title: "Protein–Protein Interactions & Allostery", icon: "fas fa-project-diagram", desc: "Elucidating PPI interfaces, allosteric regulation, and signal transduction." },
        { title: "Intrinsically Disordered Proteins & Self-Assembly", icon: "fas fa-wave-square", desc: "Investigating IDP dynamics, amyloid aggregation, and fibril nucleation." },
        { title: "Membrane Biophysics", icon: "fas fa-border-all", desc: "Ganglioside-mediated modulation and membrane-associated fibril assembly." },
        { title: "Peptide Therapeutics & Peptidomimetics", icon: "fas fa-pills", desc: "Designing non-amyloidogenic peptide analogs for NASH fibrosis and diabetes." }
    ],

    skills: {
        computational: [
            { name: "Molecular Modeling & Simulation", level: 95 },
            { name: "Molecular Dynamics (MD / REMD / DMD)", level: 95 },
            { name: "Steered MD & Enhanced Sampling", level: 90 },
            { name: "Protein-Protein Docking & Allostery", level: 92 },
            { name: "In Silico Mutational Analysis", level: 90 }
        ],
        software: [
            { name: "AMBER", category: "MD Simulation" },
            { name: "GROMACS", category: "MD Simulation" },
            { name: "Medusa / MedusaLoop", category: "Protein Design" },
            { name: "Schrödinger Suite", category: "Drug Discovery" },
            { name: "AutoDock Vina", category: "Molecular Docking" },
            { name: "PyMOL / VMD", category: "3D Visualization" }
        ],
        programming: [
            { name: "Python", category: "Scientific Computing" },
            { name: "Bash / Shell Scripting", category: "Automation" },
            { name: "HPC & Cluster Computing", category: "Supercomputing" },
            { name: "UniProt & PDB APIs", category: "Bioinformatics APIs" },
            { name: "Data Visualization & Analytics", category: "Data Science" }
        ],
        softSkills: [
            "Independent Project Leadership",
            "Grant Writing & Management",
            "Student Mentorship & Supervision",
            "Interdisciplinary Collaboration",
            "Peer Review & Editorial Service",
            "Scientific Communication & Public Speaking"
        ]
    },

    experiences: [
        {
            role: "Postdoctoral Researcher",
            institution: "Clemson University, South Carolina, USA",
            period: "April 2024 – Present",
            location: "South Carolina, USA",
            responsibilities: [
                "Investigating cross-seeding mechanisms between IAPP and Aβ peptides using large-scale MD/REMD simulations.",
                "Designing non-amyloidogenic IAPP analogs that retain receptor signaling.",
                "Leading computational efforts in Tau–FKBP peptides (P35/P50) with international collaborators in France.",
                "Developing improved loop-modeling pipelines integrating MedusaLoop with Deep Learning architectures.",
                "Investigating ganglioside-mediated modulation of amyloid-β aggregation and membrane-associated fibril formation using discrete molecular dynamics (DMD) in collaboration with Prof. Ayyalusamy Ramamoorthy."
            ],
            achievements: "Pioneered multiscale simulations connecting PAIR alignment and fibril elongation principles."
        },
        {
            role: "MK Bhan Young Researcher Fellow",
            institution: "Translational Health Science and Technology Institute (THSTI), Faridabad, India",
            period: "October 2020 – March 2025",
            location: "Faridabad, India",
            responsibilities: [
                "Led an independent INR 6.0 million (₹60 lakh) DBT-funded project on peptide-based therapeutics for NASH fibrosis.",
                "Designed novel peptides targeting ASK1 protein–protein interactions; validated antifibrotic effects in vitro.",
                "Managed research staff and dissertation students; constructed automated computational pipelines for peptide discovery.",
                "Maintained independent project leadership during approved international research training (Apr 2024–Mar 2025)."
            ],
            achievements: "Secured competitive DBT MK Bhan Fellowship ($72,000 equivalent) and delivered validated antifibrotic peptide leads."
        },
        {
            role: "Senior Project Associate",
            institution: "THSTI, Faridabad, India",
            period: "August 2020 – September 2021",
            location: "Faridabad, India",
            responsibilities: [
                "Discovered and characterized molecular mimicry between the SARS-CoV-2 envelope protein and human histone proteins, uncovering viral pathogenesis and immune evasion pathways.",
                "Employed molecular dynamics simulations to elucidate 'histone mimicry' mechanisms at the BRD4 interface."
            ],
            achievements: "Published breakthrough insights on viral histone mimicry in Journal of Biomolecular Structure and Dynamics."
        },
        {
            role: "Postdoctoral Researcher",
            institution: "Shenzhen Institutes of Advanced Technology, Chinese Academy of Sciences",
            period: "July 2019 – December 2019",
            location: "Shenzhen, China",
            responsibilities: [
                "Elucidated structural mechanisms of G-protein biased signaling in GPCRs using advanced computational simulations."
            ],
            achievements: "Deciphered allosteric pathways governing G-protein selection in G-protein coupled receptors."
        },
        {
            role: "Teaching cum Research Associate",
            institution: "Vellore Institute of Technology (VIT University)",
            period: "July 2014 – June 2018",
            location: "Vellore, Tamil Nadu, India",
            responsibilities: [
                "Conducted doctoral research in computational biophysics with high publication output.",
                "Instructed laboratory courses in bioinformatics, computer-aided drug design, and molecular modeling for undergraduate and postgraduate students."
            ],
            achievements: "Completed Ph.D. with a 9.00/10 CGPA and published over 10 first-author research articles."
        }
    ],

    projects: [
        {
            title: "Python-Based Variant Mapping Tool",
            type: "Registered Intellectual Property (Copyright: SW-18414/2024)",
            description: "Developed an advanced Python-based structural bioinformatics platform for mapping natural variants onto protein structural and functional annotation layers using UniProt APIs and PDB structural databases.",
            features: [
                "Automated integration of residue-level secondary structure, domains, motifs, PTMs, and topology.",
                "Variant annotation parsing linked to automated visualization workflows.",
                "Ongoing expansion toward interactive web-based and AI-assisted protein interpretation."
            ],
            tech: ["Python", "UniProt API", "PDB PyMOL/Biopython", "Bioinformatics", "HPC"],
            github: "https://github.com/ashish-agrahari/variant-mapping-tool",
            demo: "#",
            image: "assets/images/bioinformatics_tool.png"
        },
        {
            title: "Peptide Therapeutics for NASH Fibrosis",
            type: "INR 6.0 Million DBT Funded Research Project",
            description: "Rational computational design of peptide-based therapeutics targeting ASK1 (Apoptosis Signal-Regulating Kinase 1) protein-protein interaction interfaces to combat Non-Alcoholic Steatohepatitis (NASH) fibrosis.",
            features: [
                "Crystallographic mining of ASK1 regulators and 14-3-3 protein interfaces.",
                "MD simulations revealing critical contact points for disruptive peptide design.",
                "In vitro validation of antifibrotic activity."
            ],
            tech: ["AMBER", "Schrödinger", "Molecular Dynamics", "Peptide Design", "ASK1/14-3-3"],
            github: "https://github.com/ashish-agrahari",
            demo: "#",
            image: "assets/images/research_md.png"
        },
        {
            title: "Amyloid Cross-Seeding & IAPP Analog Engineering",
            type: "Clemson University Research",
            description: "Large-scale MD/REMD and Discrete Molecular Dynamics (DMD) simulations dissecting cross-seeding mechanisms between IAPP (Islet Amyloid Polypeptide) and Amyloid-β peptides, and engineering non-amyloidogenic analogs.",
            features: [
                "Dissected parallel in-register alignment governing amylin fibril elongation.",
                "Designed novel IAPP analogs retaining receptor function while inhibiting fibril extension (BPS2025).",
                "Investigated ganglioside-mediated membrane aggregation."
            ],
            tech: ["DMD", "REMD", "Steered MD", "Biomolecular Self-Assembly", "Python"],
            github: "https://github.com/ashish-agrahari",
            demo: "#",
            image: "assets/images/research_md.png"
        },
        {
            title: "MedusaLoop + Deep Learning Pipeline",
            type: "Algorithm & Pipeline Development",
            description: "Developing enhanced loop-modeling computational pipelines combining physics-based MedusaLoop sampling with deep learning residue-restraint prediction.",
            features: [
                "High-accuracy backbone loop reconstruction for flexible binding regions.",
                "Integrated deep learning conformational energy scoring.",
                "Scalable parallel processing across High-Performance Computing clusters."
            ],
            tech: ["MedusaLoop", "Deep Learning", "Python", "HPC", "Structural Biophysics"],
            github: "https://github.com/ashish-agrahari",
            demo: "#",
            image: "assets/images/bioinformatics_tool.png"
        }
    ],

    publications: [
        {
            id: 1,
            category: "journals",
            authors: "Shelke, P., Tribhuvan, S., Agrahari, A.K., Saxena, R.",
            year: 2025,
            title: "The evolving landscape of mitochondrial base editing: advances in precision, modeling, and therapeutic potential.",
            journal: "Mitochondrion",
            volume: "86, 102093",
            doi: "10.1016/j.mito.2025.102093",
            link: "https://doi.org/10.1016/j.mito.2025.102093"
        },
        {
            id: 2,
            category: "journals",
            authors: "Mir, Y.R., Agrahari, A.K., Choudhary, A., Hassan, A., Taneja, A.K., Zenteno, J.C., Montes-Almanza, L., Rusmini, M., Namba, K., Banday, A.Z.",
            year: 2025,
            title: "Exome sequencing and molecular dynamics simulation characterizes a compound heterozygous GCDH missense variant leading to glutaric aciduria type 1 in a paediatric patient from Jammu and Kashmir, India.",
            journal: "Gene Reports",
            volume: "38, 102092. Elsevier",
            doi: "10.1016/j.genrep.2025.102092",
            link: "https://doi.org/10.1016/j.genrep.2025.102092"
        },
        {
            id: 3,
            category: "journals",
            authors: "Jammigumpula, H., Arukula, R., Agrahari, A.K., Ding, F., Ghnaim, A.O., Gangarapu, K.",
            year: 2025,
            title: "Electrochemical interpretations for the study of molnupiravir binding interactions with bovine serum albumin and DNA and molecular dynamics studies.",
            journal: "Biochemical and Biophysical Research Communications (BBRC)",
            volume: "769, 151988",
            doi: "10.1016/j.bbrc.2025.151988",
            link: "https://doi.org/10.1016/j.bbrc.2025.151988"
        },
        {
            id: 4,
            category: "journals",
            authors: "Joys Rachel Immanuel, Rajnish Kumar, Ashish Kumar Agrahari*, Shailendra Asthana.",
            year: 2024,
            title: "LOXL2 in non-alcoholic Steatohepatitis (NASH): Insights into fibrosis pathogenesis and therapeutic potential.",
            journal: "Liver International Communications",
            volume: "DOI: 10.1002/lci2.85",
            note: "*Corresponding author",
            link: "https://doi.org/10.1002/lci2.85"
        },
        {
            id: 5,
            category: "journals",
            authors: "Mir, Y.R., Agrahari, A.K., Hassan, A., Choudhary, A., Asthana, S., Taneja, A.K., et al.",
            year: 2024,
            title: "Identification and structural characterization of a pathogenic ARSA missense variant in two consanguineous families from Jammu and Kashmir (India) with late infantile metachromatic leukodystrophy.",
            journal: "Molecular Biology Reports",
            volume: "51(1), 30",
            link: "https://doi.org/10.1007/s11033-023-09000-0"
        },
        {
            id: 6,
            category: "journals",
            authors: "Agrahari, A.K., Srivastava, M., Singh, M., Asthana, S.",
            year: 2023,
            title: "SARS-CoV-2 envelope protein attain Kac mediated dynamical interaction network to adopt 'histone mimic' at BRD4 interface.",
            journal: "Journal of Biomolecular Structure and Dynamics",
            volume: "41(24), 15305-15319",
            link: "https://doi.org/10.1080/07391102.2023.2185500"
        },
        {
            id: 7,
            category: "journals",
            authors: "Haider, M., Sharma, S., Agrahari, A.K., Dikshit, M., Pathak, D.P., Asthana, S.",
            year: 2023,
            title: "Crystallographic mining driven computer-guided approach to identify the ASK1 inhibitor likely to perturb the catalytic region.",
            journal: "Journal of Biomolecular Structure and Dynamics",
            volume: "41, 1-15",
            link: "#"
        },
        {
            id: 8,
            category: "journals",
            authors: "Kumar, S., Verma, R., Saha, S., Agrahari, A.K., Shukla, S., Singh, O.N., Berry, U., et al.",
            year: 2023,
            title: "RNA-protein interactome at the Hepatitis E virus internal ribosome entry site.",
            journal: "Microbiology Spectrum",
            volume: "11(4), e02827-22",
            link: "https://doi.org/10.1128/spectrum.02827-22"
        },
        {
            id: 9,
            category: "journals",
            authors: "Thamim, M., Agrahari, A.K., Gupta, P., Thirumoorthy, K.",
            year: 2023,
            title: "Rational computational approaches in drug discovery: Potential inhibitors for allosteric regulation of mutant isocitrate dehydrogenase-1 enzyme in cancers.",
            journal: "Molecules",
            volume: "28(5), 2315",
            link: "https://doi.org/10.3390/molecules28052315"
        },
        {
            id: 10,
            category: "journals",
            authors: "Singh, P., Rawat, S., Agrahari, A.K., Singh, M., Chugh, S., Gurcha, S., et al.",
            year: 2022,
            title: "NSC19723, a Thiacetazone-Like Benzaldehyde Thiosemicarbazone Improves the Efficacy of TB Drugs In Vitro and In Vivo.",
            journal: "Microbiology Spectrum",
            volume: "10(6), e02592-22",
            link: "https://doi.org/10.1128/spectrum.02592-22"
        },
        {
            id: 11,
            category: "journals",
            authors: "Srivastava, M., Mittal, L., Kumari, A., Agrahari, A.K., Singh, M., Mathur, R., et al.",
            year: 2022,
            title: "Characterizing (un) binding mechanism of USP7 inhibitors to unravel the cause of enhanced binding potencies at allosteric checkpoint.",
            journal: "Protein Science",
            volume: "31(9), e4398",
            link: "https://doi.org/10.1002/pro.4398"
        },
        {
            id: 12,
            category: "journals",
            authors: "Khatri, R., Parray, H.A., Agrahari, A.K., Rizvi, Z.A., Kaul, R., Raj, S., Asthana, S., et al.",
            year: 2022,
            title: "Designing and characterization of a SARS-CoV-2 immunogen with receptor binding motif grafted on a protein scaffold: An epitope-focused vaccine approach.",
            journal: "International Journal of Biological Macromolecules",
            volume: "209, 1359-1367",
            link: "https://doi.org/10.1016/j.ijbiomac.2022.04.140"
        },
        {
            id: 13,
            category: "journals",
            authors: "Agrahari, A.K., Dikshit, M., Asthana, S.",
            year: 2022,
            title: "Crystallographic mining of ASK1 regulators to unravel the intricate PPI interfaces for the discovery of small molecules.",
            journal: "Computational and Structural Biotechnology Journal",
            volume: "20, 3734-3754",
            link: "https://doi.org/10.1016/j.csbj.2022.07.014"
        },
        {
            id: 14,
            category: "journals",
            authors: "Agrahari, A.K., Pieroni, E., Gatto, G., Kumar, A.",
            year: 2019,
            title: "The impact of missense mutation in PIGA associated with paroxysmal nocturnal hemoglobinuria and multiple congenital anomalies-hypotonia-seizures syndrome 2: A computational study.",
            journal: "Heliyon",
            volume: "5(10), e02709",
            link: "https://doi.org/10.1016/j.heliyon.2019.e02709"
        },
        {
            id: 15,
            category: "journals",
            authors: "Agrahari, A.K., Doss, G.P., Siva, R., Magesh, R., Zayed, H.",
            year: 2019,
            title: "Molecular insights of the G2019S substitution in LRRK2 kinase domain associated with Parkinson's disease: A molecular dynamics simulation approach.",
            journal: "Journal of Theoretical Biology",
            volume: "469, 163-171",
            link: "https://doi.org/10.1016/j.jtbi.2019.03.003"
        },
        {
            id: 16,
            category: "journals",
            authors: "Agrahari, A.K., Priya, M.K., Kumar, M.P., Tayubi, I.A., Siva, R., Christopher, B.P.",
            year: 2019,
            title: "Understanding the structure-function relationship of HPRT1 missense mutations in association with Lesch–Nyhan disease and HPRT1-related gout by in silico mutational analysis.",
            journal: "Computers in Biology and Medicine",
            volume: "107, 161-171",
            link: "https://doi.org/10.1016/j.compbiomed.2019.02.016"
        },
        {
            id: 17,
            category: "journals",
            authors: "Agrahari, A.K., Muskan, M., Doss, G.P., Siva, R., Zayed, H.",
            year: 2018,
            title: "Computational insights of K1444N substitution in GAP-related domain of NF1 gene associated with neurofibromatosis type 1 disease: a molecular modeling and dynamics approach.",
            journal: "Metabolic Brain Disease",
            volume: "33, 1443-1457",
            link: "https://doi.org/10.1007/s11011-018-0252-0"
        },

        // Books & Chapters
        {
            id: 101,
            category: "books",
            authors: "Kumar, A., Al Noor, A., Khajuria, K., Agrahari, A.K.",
            year: 2025,
            title: "Biomimetic Materials and Their Applications: A Holistic Perspective.",
            journal: "Book: Green Technology and Smart Materials for Engineering Applications, pp. 231-252. CRC Press",
            link: "#"
        },
        {
            id: 102,
            category: "books",
            authors: "Rana, H., Singh, P., Agrahari, A.K., Yadav, S.",
            year: 2025,
            title: "Environmental Aspect of Soft Material: Journey of Sustainable and Cost‐Effective Biosensors from Lab to Industry.",
            journal: "Book: Soft Materials‐Based Biosensing Medical Applications, pp. 467–491. John Wiley & Sons",
            link: "#"
        },
        {
            id: 103,
            category: "books",
            authors: "Paul, D., Agrahari, A.K., Singh, P., Narendrakumar, L.",
            year: 2024,
            title: "Microbial surfactants in water remediation.",
            journal: "Book: Microbial Surfactants: A sustainable class of versatile molecules, pp. 8-1-8-21",
            link: "#"
        },
        {
            id: 104,
            category: "books",
            authors: "Agrahari, A.K., Singh, P., Gulati, P.",
            year: 2024,
            title: "Kinetics of microbial growth and biosurfactant production.",
            journal: "Book: Microbial Surfactants: A sustainable class of versatile molecules, pp. 4-1-4-20",
            link: "#"
        },
        {
            id: 105,
            category: "books",
            authors: "Choudhary, A., & Agrahari, A.K.",
            year: 2024,
            title: "Computational Insights for Tomorrow's Biotechnology: Exploring Bioinformatics Frontiers.",
            journal: "Book: Futuristic Trends in Biotechnology (Vol. 3, Ch. 22). IIP Series. ISBN: 978-93-6252-358-7",
            link: "#"
        },
        {
            id: 106,
            category: "books",
            authors: "Immanuel, J.R., & Agrahari, A.K.",
            year: 2024,
            title: "Unfolding the Molecular Resource Arsenal: r-DNA Technology.",
            journal: "Book: Futuristic Trends in Biotechnology (Vol. 3, Ch. 6). IIP Series. ISBN: 978-93-6252-358-7",
            link: "#"
        },
        {
            id: 107,
            category: "books",
            authors: "Choudhary, A., Khatun, S., & Agrahari, A.K.",
            year: 2026,
            title: "Computers in Pharmaceutical Sciences.",
            journal: "Book: Computer Simulations in the Pharmaceutical Industry. CRC Press, Taylor & Francis (26 pp. Forthcoming)",
            link: "#"
        },
        {
            id: 108,
            category: "books",
            authors: "Agrahari, A.K., Rana, H., Swetanshu, Singh, P., Singh, P., & Golla, V.K.",
            year: 2026,
            title: "Molecular Dynamics Simulations of Drugs and Excipients.",
            journal: "Book: Computer Simulations in the Pharmaceutical Industry. CRC Press, Taylor & Francis (21 pp. Forthcoming)",
            link: "#"
        },

        // Manuscripts in Review / Prep
        {
            id: 201,
            category: "review",
            authors: "Agrahari, A.K.*, Choudhary, A., Sarmadhikari, D., Ding, F., & Asthana, S.",
            year: 2025,
            title: "Elucidation of Molecular Mechanisms of ASK1 Regulation by 14-3-3 for NASH therapeutics: Insights from Computational Simulations.",
            journal: "Under review in Protein Science (*corresponding author)",
            link: "#"
        },
        {
            id: 202,
            category: "review",
            authors: "Agrahari, A.K. & Ding, F.",
            year: 2025,
            title: "Mechanistic basis of Arctic E22G-driven amyloidogenicity switch between Aβ40 and Aβ42.",
            journal: "Manuscript in preparation. Connects PAIR alignment, dimer nucleation, and aggregation hierarchy in Aβ isoforms.",
            link: "#"
        },
        {
            id: 203,
            category: "review",
            authors: "Agrahari, A.K. & Ding, F.",
            year: 2025,
            title: "Parallel in-register alignment governs amylin fibril elongation and guides rational analog design.",
            journal: "Manuscript in preparation. Explains how hIAPP, rIAPP, and pramlintide differ in fibril elongation and receptor compatibility.",
            link: "#"
        },
        {
            id: 204,
            category: "review",
            authors: "Agrahari, A.K., Ding, F.",
            year: 2025,
            title: "BPS2025-Inhibition of IAPP fibril extension and retention of receptor function by novel IAPP analogs: A computational study.",
            journal: "Conference Abstract: Biophysical Journal, 124(3), 409a. Elsevier",
            link: "#"
        }
    ],

    education: [
        {
            degree: "Ph.D. in Computational Biophysics",
            institution: "Vellore Institute of Technology (VIT University), Vellore, India",
            period: "2014 – 2018",
            grade: "CGPA: 9.00 / 10",
            details: "Specialized in molecular dynamics, protein structure analysis, and in silico mutation dynamics."
        },
        {
            degree: "B.Tech in Bioinformatics",
            institution: "Vellore Institute of Technology (VIT University), Vellore, India",
            period: "2010 – 2014",
            grade: "CGPA: 8.19 / 10",
            details: "Core training in algorithm development, structural biology, programming, and genomics."
        }
    ],

    grantsAndIp: [
        {
            title: "DBT MK Bhan Young Researcher Fellowship",
            agency: "Department of Biotechnology (DBT), Ministry of Science & Technology, Govt. of India",
            amount: "INR 60 Lakhs (approx. $72,000)",
            duration: "3 Years (2020 – 2025)",
            projectTitle: "Peptide-based therapeutics for NASH fibrosis."
        },
        {
            title: "Python-Based Variant Mapping Tool",
            agency: "Copyright Office, Govt. of India",
            registrationNo: "SW-18414/2024",
            year: "2024",
            details: "Registered structural bioinformatics software platform for mapping natural variants onto functional protein annotation layers."
        }
    ],

    awards: [
        { title: "MK Bhan Young Researcher Fellowship", organization: "Department of Biotechnology (DBT), India", year: "2021" },
        { title: "Second Prize – Bioinformatics Education Grand Challenge Eduthon", organization: "GOBLET / CoBLET International", year: "2022" },
        { title: "Best Poster Award", organization: "THSTI Foundation Day, Faridabad", year: "2022" },
        { title: "SERB-DST & Immunology Foundation Travel Award", organization: "Biophysics at the Dawn of Exascale Computers, Germany", year: "2022" },
        { title: "ICGEB Travel Award", organization: "International Centre for Genetic Engineering and Biotechnology", year: "2018" },
        { title: "APBioNET Travel Award", organization: "Asia-Pacific Bioinformatics Network", year: "2018" },
        { title: "eChemInfo Milano Gold Bursary", organization: "University of Milan, Italy", year: "2018" }
    ],

    invitedTalks: [
        { title: "Exploring Biomolecular Dynamics: Fundamentals of MD & Protein–Ligand Interactions using AMBER", event: "FDP – Anurag University, Hyderabad", date: "19–23 March 2024", role: "Expert Speaker" },
        { title: "5th International Conference on Global Trends in Pharmaceutical & Biomedical Research (GTPBR2024)", event: "AU Pharmacon – Anurag University, Hyderabad", date: "27–28 December 2024", role: "Invited Speaker" },
        { title: "Unlocking Drug Discovery Potentials through Structural Bioinformatics", event: "FDP – Anurag University, Hyderabad", date: "9–13 October 2023", role: "FDP Speaker" },
        { title: "Interdisciplinary Aspects of Life Sciences for Translational Research", event: "FDP – Galgotias University, Greater Noida", date: "24–28 January 2023", role: "Keynote Speaker" },
        { title: "Role of Structural Bioinformatics in Drug Discovery", event: "Parul Institute of Technology", date: "20 Aug 2022", role: "Expert Speaker Webinar" },
        { title: "Application of Bioinformatics in Cancer Biology", event: "VIT University, Vellore", date: "09 Nov 2022 & 19 Oct 2022", role: "Guest Lecture" },
        { title: "Challenges & Applications of Homology Modeling in Drug Discovery", event: "VIT University (Virtual)", date: "20 Sep 2019", role: "Guest Lecture" }
    ],

    editorialService: {
        editorRole: "Review Editor – Precision Medicine (Frontiers in Medicine)",
        reviewerFor: [
            "ACS Chemical Neuroscience",
            "Scientific Reports (Nature Publishing)",
            "Heliyon (Cell Press)",
            "Journal of Biomolecular Structure & Dynamics (JBSD)",
            "Journal of Theoretical Biology (JTB)",
            "Computers in Biology & Medicine",
            "BBA – Molecular Basis of Disease"
        ]
    },

    mentorship: [
        { name: "Abhishek Choudhary", role: "Project Associate-I & 6-month Dissertation Trainee (THSTI)", period: "Jan 2023 – Sep 2024" },
        { name: "Tulika Sinha", role: "Project Associate-I (THSTI)", period: "Apr 2023 – July 2023" },
        { name: "Joys Rachel Immanuel", role: "6-month Dissertation Trainee (THSTI)", period: "Mar 2023 – Aug 2023" }
    ],

    gallery: [
        { title: "Molecular Dynamics Simulation", category: "research", image: "assets/images/research_md.png", caption: "3D protein backbone dynamics & allosteric binding" },
        { title: "Python Variant Mapping Interface", category: "research", image: "assets/images/bioinformatics_tool.png", caption: "Registered IP software SW-18414/2024" },
        { title: "International Conference Speaker", category: "events", image: "assets/images/conference.png", caption: "Presenting research on protein engineering" },
        { title: "Senior Research Scientist Portrait", category: "profile", image: "assets/images/profile.png", caption: "Dr. Ashish Kumar Agrahari, Ph.D." }
    ],

    testimonials: [
        {
            quote: "Dr. Agrahari is an outstanding computational biophysicist whose insights into amyloid aggregation and molecular dynamics have significantly advanced our joint multiscale simulation projects.",
            author: "Prof. Ayyalusamy Ramamoorthy",
            title: "Collaborating Professor",
            institution: "Clemson University & International Collaborations"
        },
        {
            quote: "Ashish demonstrated impressive leadership and computational rigor in directing the INR 60 Lakh DBT MK Bhan project on ASK1 targeting peptides for NASH fibrosis.",
            author: "Dr. Shailendra Asthana",
            title: "Research Collaborator & Mentor",
            institution: "THSTI, India"
        }
    ]
};
