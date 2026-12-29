
const makeResource = (provider, title, description, url) => ({
    provider, title, description, url
});

const MG = (title, url, description) =>
    makeResource("MATHS GENIE", title, description, url);

const CM = (title, url, description) =>
    makeResource("CORBETTMATHS", title, description, url);

const MB = searchTerm =>
    makeResource(
        "MR BARTON MATHS",
        "Edexcel Higher Exam Questions",
        `Find Edexcel Higher exam questions for ${searchTerm}, including mark schemes and worked solutions.`,
        `https://mrbartonmaths.com/ultimate-exam-question-finder/#qual=gcse&board=Edexcel&tier=H&q=${encodeURIComponent(searchTerm)}`
    );

const ALG = (mgTitle, mgUrl, mgDescription,
             cmTitle, cmUrl, cmDescription, searchTerm) => [
    MG(mgTitle, mgUrl, mgDescription),
    CM(cmTitle, cmUrl, cmDescription),
    MB(searchTerm)
];
window.LOCKIN_RESOURCES = {

    "Ordering positive and negative numbers": [
        MG("Negative Numbers",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-8-negative-numbers",
            "Revise comparing and ordering negative numbers."),
        CM("Ordering Numbers",
            "https://corbettmaths.com/2019/09/02/ordering-numbers-practice-questions/",
            "Complete the ordering numbers practice questions."),
        MB("Negative Numbers")
    ],

    "Four operations and place value": [
        MG("Place Value",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-6-place-value",
            "Revise place value and the four operations."),
        CM("Using Calculations",
            "https://corbettmaths.com/2019/09/02/using-calculations-practice-questions/",
            "Practise calculations using the four operations."),
        MB("Four Operations")
    ],

    "Order of operations and inverse operations": [
        MG("Powers and Roots",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-9-powers-and-roots",
            "Revise calculations involving powers and roots."),
        CM("Order of Operations",
            "https://corbettmaths.com/2019/09/02/order-of-operations-practice-questions/",
            "Practise using BIDMAS correctly."),
        MB("Order of Operations")
    ],

    "Factors, multiples, primes, HCF and LCM": [
        MG("Prime Factors, HCF and LCM",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-3-prime-factors-hcf-and-lcm",
            "Revise factors, multiples, primes, HCF and LCM."),
        CM("Multiples, Factors and Primes",
            "https://corbettmaths.com/2019/09/02/multiples-factors-and-primes-practice-questions/",
            "Practise identifying factors, multiples and primes."),
        MB("Factors, Multiples, HCF and LCM")
    ],

    "Prime factorisation": [
        MG("Prime Factors, HCF and LCM",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-3-prime-factors-hcf-and-lcm",
            "Revise expressing numbers as products of prime factors."),
        CM("Product of Primes, LCM and HCF",
            "https://corbettmaths.com/2019/09/02/product-of-primes-lcm-hcf-practice-questions/",
            "Practise prime factor decomposition."),
        MB("Prime Factorisation")
    ],

    "Systematic listing and the product rule for counting": [
        MG("The Product Rule for Counting",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-3-the-product-rule-for-counting",
            "Revise systematic listing and counting combinations."),
        CM("Product Rule for Counting",
            "https://corbettmaths.com/2019/10/17/product-rule-for-counting-practice-questions/",
            "Complete the product rule practice questions."),
        MB("Product Rule")
    ],

    "Powers, roots and estimating powers and roots": [
        MG("Powers and Roots",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-9-powers-and-roots",
            "Revise powers, square roots and cube roots."),
        CM("Square Numbers and Square Roots",
            "https://corbettmaths.com/2019/09/02/square-numbers-and-square-roots-practice-questions/",
            "Practise square numbers and roots. Use this alongside the estimation topic."),
        MB("Powers and Roots")
    ],

    "Integer and fractional indices": [
        MG("Fractional and Negative Indices",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-2-fractional-and-negative-indices",
            "Revise integer, negative and fractional indices."),
        CM("Indices",
            "https://corbettmaths.com/2019/09/02/indices-practice-questions/",
            "Practise index laws and powers."),
        MB("Indices")
    ],

    "Exact calculations with fractions and multiples of π": [
        MG("Fractions",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-2-fractions",
            "Practise exact calculations with fractions."),
        CM("Multiplying Fractions",
            "https://corbettmaths.com/2019/09/02/multiplying-fractions-practice-questions/",
            "Practise fraction calculations. This is supplementary to exact calculations involving π."),
        MB("Fractions")
    ],

    "Surds: simplifying and rationalising denominators": [
        MG("Surds",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-1-surds",
            "Revise simplifying surds and rationalising denominators."),
        CM("Surds",
            "https://corbettmaths.com/2019/08/29/surds-practice-questions/",
            "Practise simplifying and working with surds."),
        MB("Surds")
    ],

    "Standard form": [
        MG("Standard Form",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-4-standard-form",
            "Revise converting, multiplying and dividing numbers in standard form."),
        CM("Standard Form",
            "https://corbettmaths.com/2019/08/29/standard-form-practice-questions/",
            "Complete the standard form practice questions."),
        MB("Standard Form")
    ],

    "Fractions, decimals and recurring decimals": [
        MG("Recurring Decimals to Fractions",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-1-recurring-decimals-to-fractions",
            "Practise converting recurring decimals into fractions."),
        CM("Recurring Decimals",
            "https://corbettmaths.com/2018/04/04/recurring-decimals/",
            "Complete the recurring decimals practice questions."),
        MB("Recurring Decimals")
    ],

    "Fractions in ratio problems": [
        MG("Fractions of an Amount",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-4-fractions-of-an-amount",
            "Practise finding fractions of quantities."),
        CM("Fraction of Amounts",
            "https://corbettmaths.com/2019/08/29/fraction-of-amounts-practice-questions/",
            "Practise finding fractions of amounts in problems."),
        MB("Fractions and Ratio")
    ],

    "Fractions and percentages as operators": [
        MG("Fractions, Decimals and Percentages",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-5-fractions-decimals-and-percentages",
            "Revise fractions, decimals and percentages."),
        CM("Percentages and Fractions",
            "https://corbettmaths.com/2019/08/29/percentages-and-fractions-practice-questions/",
            "Practise calculations involving fractions and percentages."),
        MB("Fractions and Percentages")
    ],

    "Units and compound measures": [
        MG("Conversions and Units",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-10-conversions-and-units",
            "Revise converting units and working with measurements."),
        CM("Metric Units",
            "https://corbettmaths.com/2019/09/09/metric-units-practice-questions/",
            "Practise metric unit conversions. This is a units worksheet rather than a full compound-measures worksheet."),
        MB("Compound Measures")
    ],

    "Estimation and checking calculations": [
        MG("Estimating",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-3-estimating",
            "Practise estimating calculations and checking answers."),
        CM("Estimation",
            "https://corbettmaths.com/2019/09/02/estimation-practice-questions/",
            "Complete the estimation practice questions."),
        MB("Estimation")
    ],

    "Rounding, truncation and error intervals": [
        MG("Error Intervals",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-1-error-intervals",
            "Revise rounding, accuracy and error intervals."),
        CM("Rounding",
            "https://corbettmaths.com/2019/08/29/rounding-practice-questions/",
            "Practise rounding. Corbettmaths also links to error interval practice."),
        MB("Error Intervals")
    ],

    "Upper and lower bounds": [
        MG("Bounds",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-2-bounds",
            "Practise finding upper and lower bounds."),
        CM("Limits of Accuracy",
            "https://corbettmaths.com/2018/04/04/limits-of-accuracy/",
            "Practise limits of accuracy and error intervals."),
        MB("Bounds")
    ],

    

    "Algebraic notation and vocabulary": ALG(
        "Simplifying Algebra",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-6-simplifying-algebra/revision-guides",
        "Revise algebraic notation, coefficients, terms and variables.",
        "Algebra: Notation",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find the algebraic notation resources.",
        "Algebraic Notation"
    ),

    "Substitution into expressions and formulae": ALG(
        "Substitution",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-13-substitution/revision-guides",
        "Revise substituting values into expressions and formulae.",
        "Substitution",
        "https://corbettmaths.com/2019/08/22/substitution-practice-questions/",
        "Complete the substitution practice questions.",
        "Substitution"
    ),

    "Expressions, equations, formulae and identities": ALG(
        "Writing an Expression",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-7-writing-an-expression/revision-guides",
        "Revise forming and understanding algebraic expressions.",
        "Expressions and Formulae",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find the expressions, formulae and equations resources.",
        "Expressions Equations Formulae"
    ),

    "Collecting like terms and simplifying expressions": ALG(
        "Simplifying Algebra",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-6-simplifying-algebra/revision-guides",
        "Revise collecting like terms and simplifying expressions.",
        "Collecting Like Terms",
        "https://corbettmaths.com/2019/08/22/collecting-like-terms-practice-questions/",
        "Complete the collecting like terms practice questions.",
        "Collecting Like Terms"
    ),

    "Expanding single and multiple brackets": ALG(
        "Expanding and Factorising",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-8-expanding-and-factorising/revision-guides",
        "Revise expanding single and multiple brackets.",
        "Expanding Brackets",
        "https://corbettmaths.com/2019/08/22/expanding-brackets-practice-questions/",
        "Practise expanding brackets.",
        "Expanding Brackets"
    ),

    "Factorising expressions and quadratics": ALG(
        "Expanding and Factorising",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-8-expanding-and-factorising/revision-guides",
        "Revise factorising expressions and quadratic expressions.",
        "Factorising",
        "https://corbettmaths.com/2019/08/29/factorising-practice-questions/",
        "Practise factorising algebraic expressions.",
        "Factorising"
    ),

    "Algebraic fractions": ALG(
        "Algebraic Fractions",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-6-algebraic-fractions/revision-guides",
        "Revise simplifying and calculating with algebraic fractions.",
        "Algebraic Fractions",
        "https://corbettmaths.com/2019/08/22/algebraic-fractions-practice-questions/",
        "Practise simplifying algebraic fractions.",
        "Algebraic Fractions"
    ),

    "Laws of indices in algebra": ALG(
        "Indices",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-2-indices/revision-guides",
        "Revise applying index laws to algebraic expressions.",
        "Indices",
        "https://corbettmaths.com/2019/09/02/indices-practice-questions/",
        "Practise using the laws of indices.",
        "Indices"
    ),

    "Rearranging formulae and changing the subject": ALG(
        "Changing the Subject",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-6-changing-the-subject-of-a-formula/revision-guides",
        "Revise rearranging formulae to change the subject.",
        "Changing the Subject",
        "https://corbettmaths.com/2018/04/04/changing-the-subject/",
        "Practise rearranging formulae.",
        "Changing the Subject"
    ),

    "Algebraic identities, arguments and proof": ALG(
        "Proof",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-3-proof/revision-guides",
        "Revise algebraic identities and mathematical proof.",
        "Algebraic Proof",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find the algebraic proof resources.",
        "Algebraic Proof"
    ),

    "Functions, inverse functions and composite functions": ALG(
        "Inverse and Composite Functions",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-9-inverse-and-composite-functions/revision-guides",
        "Revise function notation, inverse functions and composite functions.",
        "Functions",
        "https://corbettmaths.com/more/further-maths/",
        "Find function notation and composite function resources.",
        "Functions"
    ),

    "Coordinates in all four quadrants": ALG(
        "Coordinates",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-12-coordinates/revision-guides",
        "Revise plotting and interpreting coordinates in four quadrants.",
        "Coordinates",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find the coordinate and graph resources.",
        "Coordinates"
    ),

    "Straight-line graphs and equations of lines": ALG(
        "Drawing Linear Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-15-drawing-linear-graphs/revision-guides",
        "Revise drawing and interpreting straight-line graphs.",
        "Drawing Linear Graphs",
        "https://corbettmaths.com/2019/09/02/drawing-linear-graphs-practice-questions/",
        "Practise drawing straight-line graphs.",
        "Linear Graphs"
    ),

    "Gradients, intercepts and parallel or perpendicular lines": ALG(
        "Parallel and Perpendicular Lines",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-6-parallel-and-perpendicular-lines/revision-guides",
        "Revise gradients, intercepts and parallel or perpendicular lines.",
        "Gradients and Equations of Lines",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find gradient and equation of a line resources.",
        "Gradient"
    ),

    "Quadratic graphs, roots and turning points": ALG(
        "Drawing Quadratic Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-9-drawing-quadratic-graphs/revision-guides",
        "Revise quadratic graphs, roots and turning points.",
        "Quadratic Graphs",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find the quadratic graph practice questions.",
        "Quadratic Graphs"
    ),

    "Completing the square to find turning points": ALG(
        "Completing the Square",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-4-completing-the-square/revision-guides",
        "Revise completing the square and finding turning points.",
        "Completing the Square",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find the completing the square practice questions.",
        "Completing the Square"
    ),

    "Sketching linear, quadratic, cubic and reciprocal graphs": ALG(
        "Drawing Other Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-10-drawing-other-graphs-cubic-reciprocal/revision-guides",
        "Revise sketching and recognising different types of graphs.",
        "Graphs",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find graph sketching resources.",
        "Sketching Graphs"
    ),

    "Exponential and trigonometric graphs": ALG(
        "Exponential and Trigonometric Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-8-trigonometric-and-exponential-graphs/revision-guides",
        "Revise recognising exponential and trigonometric graphs.",
        "Graphs",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find exponential and trigonometric graph resources.",
        "Exponential Trigonometric Graphs"
    ),

    "Translations and reflections of graphs": ALG(
        "Transforming Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-2-transforming-graphs-y-f-x/revision-guides",
        "Revise translating and reflecting graphs.",
        "Transformations of Graphs",
        "https://corbettmaths.com/2019/09/06/transformations-of-graphs-practice-questions/",
        "Practise transformations of graphs.",
        "Transformations of Graphs"
    ),

    "Graphs in real-life and non-standard contexts": ALG(
        "Real-Life Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-16-real-life-and-distance-time-graphs/revision-guides",
        "Revise interpreting graphs in real-life situations.",
        "Real-Life Graphs",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find real-life graph practice resources.",
        "Real Life Graphs"
    ),

    "Gradients and areas under graphs": ALG(
        "Gradients and Areas",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-14-gradient-of-a-line/revision-guides",
        "Revise gradients and estimating areas under graphs.",
        "Graphs",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find graph gradient and area resources.",
        "Gradient Area Graphs"
    ),

    "Equation of a circle and tangents to a circle": ALG(
        "Equation of a Circle",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Find resources for equations of circles and tangents.",
        "Equation of a Circle",
        "https://corbettmaths.com/contents/?enable=algebra",
        "Find equation of a circle and tangent resources.",
        "Equation of a Circle"
    ),

    "Solving linear equations": ALG(
        "Solving Equations",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-14-solving-equations/revision-guides",
        "Revise solving linear equations.",
        "Solving Equations",
        "https://corbettmaths.com/2019/08/28/solving-equations-practice-questions/",
        "Complete the solving equations practice questions.",
        "Solving Equations"
    ),

    "Solving quadratic equations: factorising, completing the square and formula": ALG(
        "Solving Quadratics",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-8-solving-quadratics/revision-guides",
        "Revise solving quadratic equations using different methods.",
        "Solving Quadratics",
        "https://corbettmaths.com/2018/04/04/solving-quadratics/",
        "Practise solving quadratic equations.",
        "Quadratic Equations"
    ),

    "Simultaneous equations: linear and linear": ALG(
        "Simultaneous Equations",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-11-simultaneous-equations/revision-guides",
        "Revise solving pairs of simultaneous linear equations.",
        "Simultaneous Equations",
        "https://corbettmaths.com/2019/09/05/simultaneous-equations-practice-questions/",
        "Practise solving simultaneous equations.",
        "Simultaneous Equations"
    ),

    "Simultaneous equations: linear and quadratic": ALG(
        "Quadratic Simultaneous Equations",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-1-quadratic-simultaneous-equations/revision-guides",
        "Revise solving simultaneous linear and quadratic equations.",
        "Non-Linear Simultaneous Equations",
        "https://corbettmaths.com/2019/09/05/non-linear-simultaneous-equations-practice-questions/",
        "Practise solving non-linear simultaneous equations.",
        "Non Linear Simultaneous Equations"
    ),

    "Numerical methods and iteration": ALG(
        "Iteration",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-10-iteration/revision-guides",
        "Revise numerical methods and iterative processes.",
        "Iteration",
        "https://corbettmaths.com/2017/06/13/iteration-worksheet/",
        "Complete the iteration practice questions.",
        "Iteration"
    ),

    "Forming and solving equations from problems": ALG(
        "Forming and Solving Equations",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-6-forming-and-solving-equations/revision-guides",
        "Revise forming equations from worded problems and solving them.",
        "Forming Expressions",
        "https://corbettmaths.com/2019/08/22/forming-expressions-practice-questions/",
        "Practise forming algebraic expressions from problems.",
        "Forming Equations"
    ),

    "Linear inequalities in one and two variables": ALG(
        "Inequalities",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-5-inequalities/revision-guides",
        "Revise solving and representing linear inequalities.",
        "Inequalities",
        "https://corbettmaths.com/2019/08/29/inequalities-practice-questions/",
        "Practise solving inequalities.",
        "Linear Inequalities"
    ),

    "Quadratic inequalities": ALG(
        "Quadratic Inequalities",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-6-quadratic-inequalities/revision-guides",
        "Revise solving quadratic inequalities.",
        "Quadratic Inequalities",
        "https://corbettmaths.com/2019/09/09/quadratic-inequalities-practice-questions/",
        "Practise solving quadratic inequalities.",
        "Quadratic Inequalities"
    ),

    "Generating sequences from term-to-term and position-to-term rules": ALG(
        "Sequences",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-7-sequences-nth-term/revision-guides",
        "Revise generating sequences from different rules.",
        "Sequences",
        "https://corbettmaths.com/2019/09/05/sequences-practice-questions/",
        "Practise generating and continuing sequences.",
        "Sequences"
    ),

    "Special sequences: triangular, square, cube and Fibonacci": ALG(
        "Sequences",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-7-sequences-nth-term/revision-guides",
        "Revise recognising and continuing special number sequences.",
        "Sequences Patterns",
        "https://corbettmaths.com/2019/09/05/sequences-patterns-practice-questions/",
        "Practise recognising and continuing number sequences.",
        "Special Sequences"
    ),

    "Arithmetic, quadratic and geometric sequences": ALG(
        "Sequences",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-7-sequences-nth-term/revision-guides",
        "Revise arithmetic, quadratic and geometric sequences.",
        "Sequences",
        "https://corbettmaths.com/2019/09/05/sequences-practice-questions/",
        "Practise working with different types of sequences.",
        "Arithmetic Quadratic Geometric Sequences"
    ),

    "Finding the nth term of linear and quadratic sequences": ALG(
        "Nth Term of a Quadratic Sequence",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-5-the-nth-term-of-a-quadratic-sequence/revision-guides",
        "Revise finding the nth term of linear and quadratic sequences.",
        "Nth Term",
        "https://corbettmaths.com/2019/09/02/quadratic-nth-term-practice-questions/",
        "Practise finding the nth term, including quadratic sequences.",
        "Nth Term"

    ),

    "Converting units and compound units": ALG(
        "Conversions and Units",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-10-conversions-and-units/revision-guides",
        "Revise converting units and working with compound units.",
        "Metric Units",
        "https://corbettmaths.com/2019/09/09/metric-units-practice-questions/",
        "Practise converting between metric units.",
        "Unit Conversions"
    ),

    "Scale factors, scale drawings and maps": ALG(
        "Scale Drawings",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-11-scale-drawings/revision-guides",
        "Revise scale factors, scale drawings and maps.",
        "Scales and Maps",
        "https://corbettmaths.com/2019/09/05/scales-and-maps-practice-questions/",
        "Complete the scales and maps practice questions.",
        "Scale Drawings"
    ),

    "Expressing one quantity as a fraction of another": ALG(
        "Ratio",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-5-ratio/revision-guides",
        "Revise expressing one quantity as a fraction of another.",
        "Ratio: Expressing as Fractions or Percentages",
        "https://corbettmaths.com/contents/",
        "Find the ratio expressing as fractions and percentages practice questions.",
        "Ratio as a Fraction"
    ),

    "Writing and simplifying ratios": ALG(
        "Writing and Simplifying Ratio",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-4-writing-and-simplifying-ratio/revision-guides",
        "Revise writing ratios and simplifying them into their simplest form.",
        "Ratio",
        "https://corbettmaths.com/contents/",
        "Find the ratio simplifying practice questions.",
        "Simplifying Ratios"
    ),

    "Sharing amounts in a ratio": ALG(
        "Ratio",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-5-ratio/revision-guides",
        "Revise sharing amounts into parts using a given ratio.",
        "Sharing in a Ratio",
        "https://corbettmaths.com/contents/",
        "Find the ratio sharing the total practice questions.",
        "Sharing in a Ratio"
    ),

    "Ratio in context: mixing, scaling and concentration": ALG(
        "Proportion",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-6-proportion/revision-guides",
        "Apply ratios to recipes, mixing, scaling and concentration problems.",
        "Recipes",
        "https://corbettmaths.com/contents/",
        "Find the recipes and proportion practice questions.",
        "Ratio Problems"
    ),

    "Multiplicative relationships, ratios and fractions": ALG(
        "Writing a Ratio as a Fraction or Linear Function",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-1-writing-a-ratio-as-a-fraction-or-linear-function/revision-guides",
        "Connect ratios, fractions and multiplicative relationships.",
        "Ratio",
        "https://corbettmaths.com/contents/",
        "Find ratio and fraction practice questions.",
        "Ratio Fractions"
    ),

    "Proportion as equality of ratios": ALG(
        "Proportion",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-6-proportion/revision-guides",
        "Revise proportion as equality between two ratios.",
        "Direct and Inverse Proportion",
        "https://corbettmaths.com/2019/09/02/direct-and-inverse-proportion-practice-questions/",
        "Practise using proportional relationships.",
        "Proportion"
    ),

    "Connecting ratios, fractions and linear functions": ALG(
        "Writing a Ratio as a Fraction or Linear Function",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-1-writing-a-ratio-as-a-fraction-or-linear-function/revision-guides",
        "Connect ratios and fractions to linear relationships.",
        "Ratio: Equations and Ratios",
        "https://corbettmaths.com/contents/",
        "Find ratio equations and relationships practice questions.",
        "Ratio Linear Functions"
    ),

    "Percentages, percentage change and original values": ALG(
        "Reverse Percentages",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-3-reverse-percentages/revision-guides",
        "Revise percentages, percentage change and reverse percentages.",
        "Reverse Percentages",
        "https://corbettmaths.com/2019/09/02/reverse-percentages-practice-questions/",
        "Practise finding original values and percentage changes.",
        "Reverse Percentages"
    ),

    "Simple interest and financial mathematics": ALG(
        "Compound Interest and Depreciation",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-1-compound-interest-and-depreciation/revision-guides",
        "Revise financial mathematics, including interest calculations.",
        "Simple Interest",
        "https://corbettmaths.com/2021/11/01/simple-interest-practice-questions/",
        "Complete the simple interest practice questions.",
        "Simple Interest"
    ),

    "Direct proportion": ALG(
        "Direct and Inverse Proportion",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-2-direct-and-inverse-proportion/revision-guides",
        "Revise direct proportion and proportional relationships.",
        "Direct and Inverse Proportion",
        "https://corbettmaths.com/2019/09/02/direct-and-inverse-proportion-practice-questions/",
        "Practise direct proportion questions.",
        "Direct Proportion"
    ),

    "Inverse proportion": ALG(
        "Direct and Inverse Proportion",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-2-direct-and-inverse-proportion/revision-guides",
        "Revise inverse proportion and how quantities change together.",
        "Direct and Inverse Proportion",
        "https://corbettmaths.com/2019/09/02/direct-and-inverse-proportion-practice-questions/",
        "Practise inverse proportion questions.",
        "Inverse Proportion"
    ),

    "Equations for direct and inverse proportion": ALG(
        "Direct and Inverse Proportion",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-3-direct-and-inverse-proportion/revision-guides",
        "Revise forming and solving equations involving direct and inverse proportion.",
        "Direct and Inverse Proportion",
        "https://corbettmaths.com/2019/09/02/direct-and-inverse-proportion-practice-questions/",
        "Practise forming equations from proportional relationships.",
        "Proportion Equations"
    ),

    "Compound measures: speed, density and pressure": ALG(
        "Speed and Density",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-5-speed-and-density/revision-guides",
        "Revise speed, density and compound measure calculations.",
        "Density and Pressure",
        "https://corbettmaths.com/2018/04/04/density-2/",
        "Practise density questions. Pressure is covered separately in Corbettmaths.",
        "Speed Density Pressure"
    ),

    "Comparing lengths, areas and volumes using ratios": ALG(
        "Similar Shapes",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-20-similar-shapes-lengths/revision-guides",
        "Revise scale factors for lengths, areas and volumes.",
        "Similar Shapes: Sides",
        "https://corbettmaths.com/2019/09/05/similar-shapes-sides-practice-questions/",
        "Practise finding missing lengths in similar shapes.",
        "Similar Shapes Area Volume"
    ),

    "Gradient as a rate of change": ALG(
        "Gradient of a Line",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-14-gradient-of-a-line/revision-guides",
        "Understand gradient as a rate of change.",
        "Rates of Change",
        "https://corbettmaths.com/2019/09/02/rates-of-change-practice-questions/",
        "Practise interpreting rates of change.",
        "Gradient Rate of Change"
    ),

    "Graphs of direct and inverse proportion": ALG(
        "Direct and Inverse Proportion",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-2-direct-and-inverse-proportion/revision-guides",
        "Revise recognising and interpreting direct and inverse proportion graphs.",
        "Proportion Graphs",
        "https://corbettmaths.com/contents/",
        "Find the proportion graphs practice questions.",
        "Proportion Graphs"
    ),

    "Average and instantaneous rates of change": ALG(
        "Velocity Time Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-7-velocity-time-graphs/revision-guides",
        "Revise interpreting rates of change, including average and instantaneous rates.",
        "Rates of Change",
        "https://corbettmaths.com/2019/09/02/rates-of-change-practice-questions/",
        "Practise average and instantaneous rates of change.",
        "Average Instantaneous Rate of Change"
    ),

    "Gradients of chords and tangents": ALG(
        "Velocity Time Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-7-velocity-time-graphs/revision-guides",
        "Revise gradients and rates of change using graphs.",
        "Instantaneous Rate of Change",
        "https://corbettmaths.com/contents/",
        "Find the instantaneous rate of change practice questions.",
        "Gradients Chords Tangents"
    ),

    "Growth and decay, including compound interest": ALG(
        "Repeated Percentage Change",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-4-repeated-percentage-change/revision-guides",
        "Revise compound interest, growth, decay and depreciation.",
        "Compound Interest",
        "https://corbettmaths.com/2019/09/02/compound-interest-practice-questions/",
        "Complete the compound interest practice questions.",
        "Compound Interest Growth Decay"
    ),

    "Iterative processes in growth and decay": ALG(
        "Iteration",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-10-iteration/revision-guides",
        "Revise using iteration to model repeated changes.",
        "Iteration",
        "https://corbettmaths.com/2017/06/13/iteration-worksheet/",
        "Complete the iteration practice questions.",
        "Iteration Growth Decay"
    )

};
