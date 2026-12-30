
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
    ),

    "Geometrical notation, diagrams and symmetry": ALG(
        "Angles",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-10-angles/revision-guides",
        "Revise geometrical notation, diagrams and symmetry.",
        "Symmetry",
        "https://corbettmaths.com/contents/",
        "Find the line and rotational symmetry practice questions.",
        "Geometrical Notation Symmetry"
    ),

    "Constructions: perpendicular and angle bisectors": ALG(
        "Loci and Construction",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-15-loci-and-construction/revision-guides",
        "Revise constructing perpendicular bisectors and angle bisectors.",
        "Constructions",
        "https://corbettmaths.com/2018/04/04/constructions-2/",
        "Practise constructions, including perpendicular and angle bisectors.",
        "Constructions Angle Bisectors"
    ),

    "Constructions: perpendicular lines and loci": ALG(
        "Loci and Construction",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-15-loci-and-construction/revision-guides",
        "Revise perpendicular constructions and loci problems.",
        "Loci",
        "https://corbettmaths.com/contents/",
        "Find the loci and perpendicular construction practice questions.",
        "Loci Perpendicular Lines"
    ),

    "Angles at a point, on a line and vertically opposite": ALG(
        "Angles",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-10-angles/revision-guides",
        "Revise angles at a point, on a straight line and vertically opposite.",
        "Missing Angles",
        "https://corbettmaths.com/2019/08/22/missing-angles-practice-questions/",
        "Practise finding missing angles using basic angle facts.",
        "Angles at a Point"
    ),

    "Angles in parallel lines": ALG(
        "Angles in Parallel Lines",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-10-angles-in-parallel-lines/revision-guides",
        "Revise corresponding, alternate and co-interior angles.",
        "Angles in Parallel Lines",
        "https://corbettmaths.com/contents/",
        "Find the parallel lines angle practice questions.",
        "Angles in Parallel Lines"
    ),

    "Angles in triangles and polygons": ALG(
        "Angles in Polygons",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-11-angles-in-polygons/revision-guides",
        "Revise angles in triangles and polygons.",
        "Angles in Polygons",
        "https://corbettmaths.com/contents/",
        "Practise angles in triangles, quadrilaterals and polygons.",
        "Angles in Polygons"
    ),

    "Properties of triangles and quadrilaterals": ALG(
        "Angles",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-10-angles/revision-guides",
        "Revise the properties of triangles and quadrilaterals.",
        "Angles in a Quadrilateral",
        "https://corbettmaths.com/wp-content/uploads/2018/07/Angles-in-a-Quadrilateral-pdf.pdf",
        "Practise using the angle properties of quadrilaterals.",
        "Properties of Triangles Quadrilaterals"
    ),

    "Congruence: SSS, SAS, ASA and RHS": ALG(
        "Congruent Triangles",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-14-congruent-triangles/revision-guides",
        "Revise proving triangles congruent using SSS, SAS, ASA and RHS.",
        "Congruent Triangles",
        "https://corbettmaths.com/2019/08/28/congruent-and-similar-shapes-practice-questions/",
        "Practise identifying and proving congruent triangles.",
        "Congruent Triangles"
    ),

    "Geometrical reasoning and proof": ALG(
        "Proof",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-3-proof/revision-guides",
        "Revise constructing clear geometrical arguments and proofs.",
        "Geometrical Proof",
        "https://corbettmaths.com/contents/",
        "Find geometrical reasoning and proof resources.",
        "Geometrical Proof"
    ),

    "Congruent and similar shapes": ALG(
        "Congruent Triangles",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-14-congruent-triangles/revision-guides",
        "Revise the differences between congruent and similar shapes.",
        "Congruent and Similar Shapes",
        "https://corbettmaths.com/2019/08/28/congruent-and-similar-shapes-practice-questions/",
        "Practise congruence and similarity questions.",
        "Congruent Similar Shapes"
    ),

    "Reflections, rotations, translations and enlargements": ALG(
        "Transformations",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-17-transformations/revision-guides",
        "Revise reflections, rotations, translations and enlargements.",
        "Transformations",
        "https://corbettmaths.com/contents/",
        "Find practice questions for the four transformations.",
        "Transformations"
    ),

    "Fractional and negative scale factors": ALG(
        "Enlarging with Negative Scale Factors",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-9-enlarging-with-negative-scale-factors/revision-guides",
        "Revise fractional and negative enlargement scale factors.",
        "Enlargements",
        "https://corbettmaths.com/contents/",
        "Find enlargement practice questions.",
        "Negative Fractional Scale Factors"
    ),

    "Combined transformations and invariance": ALG(
        "Transformations",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-17-transformations/revision-guides",
        "Revise combined transformations and invariant properties.",
        "Transformations",
        "https://corbettmaths.com/contents/",
        "Practise describing and combining transformations.",
        "Combined Transformations Invariance"
    ),

    "Circle terminology and properties": ALG(
        "Area and Circumference of Circles",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-16-area-and-circumference-of-circles/revision-guides",
        "Revise circle vocabulary, including radius, diameter, chord and tangent.",
        "Circle Terminology",
        "https://corbettmaths.com/contents/",
        "Find circle terminology and properties resources.",
        "Circle Terminology"
    ),

    "Circle theorems: angles, radii, tangents and chords": ALG(
        "Circle Theorems",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-10-circle-theorems/revision-guides",
        "Revise circle theorems involving angles, radii, tangents and chords.",
        "Circle Theorems",
        "https://corbettmaths.com/contents/",
        "Find circle theorem practice questions.",
        "Circle Theorems"
    ),

    "Geometrical problems on coordinate axes": ALG(
        "Midpoint of a Line Segment",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-13-midpoint-of-a-line-segment/revision-guides",
        "Revise geometrical problems involving coordinates and line segments.",
        "Coordinates",
        "https://corbettmaths.com/contents/",
        "Find coordinate geometry practice questions.",
        "Coordinate Geometry"
    ),

    "Properties of 3D shapes": ALG(
        "Plans and Elevations",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-17-plans-and-elevations/revision-guides",
        "Revise the properties and representations of three-dimensional shapes.",
        "3D Shapes",
        "https://corbettmaths.com/contents/",
        "Find 3D shape properties and geometry resources.",
        "3D Shapes"
    ),

    "Plans and elevations of 3D shapes": ALG(
        "Plans and Elevations",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-17-plans-and-elevations/revision-guides",
        "Revise plans, front elevations and side elevations.",
        "Plans and Elevations",
        "https://corbettmaths.com/contents/",
        "Practise drawing and interpreting plans and elevations.",
        "Plans Elevations"
    ),

    "Units of length, area, volume, mass and capacity": ALG(
        "Conversions and Units",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-10-conversions-and-units/revision-guides",
        "Revise converting units of length, area, volume, mass and capacity.",
        "Converting Units",
        "https://corbettmaths.com/contents/",
        "Find unit conversion practice questions.",
        "Metric Units Area Volume"
    ),

    "Measuring lengths and angles": ALG(
        "Angles",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-10-angles/revision-guides",
        "Revise measuring and calculating lengths and angles.",
        "Measuring Angles",
        "https://corbettmaths.com/contents/",
        "Find measuring angles and lengths practice questions.",
        "Measuring Lengths Angles"
    ),

    "Bearings, maps and scale drawings": ALG(
        "Bearings",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-16-bearings/revision-guides",
        "Revise three-figure bearings, maps and scale drawings.",
        "Bearings",
        "https://corbettmaths.com/contents/",
        "Find bearings and scale drawing practice questions.",
        "Bearings Maps Scale Drawings"
    ),

    "Area of triangles, parallelograms and trapezia": ALG(
        "Area and Perimeter",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-11-area-and-perimeter/revision-guides",
        "Revise calculating the area of triangles, parallelograms and trapezia.",
        "Area",
        "https://corbettmaths.com/contents/",
        "Find area practice questions for triangles, parallelograms and trapezia.",
        "Area Triangles Parallelograms Trapezia"
    ),

    "Volume of prisms and cylinders": ALG(
        "Volume of a Prism",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-13-volume-of-a-prism/revision-guides",
        "Revise calculating the volume of prisms and cylinders.",
        "Volume of a Cylinder",
        "https://corbettmaths.com/2019/09/09/volume-of-a-cylinder-practice-questions/",
        "Practise calculating the volume of cylinders.",
        "Volume Prisms Cylinders"
    ),

    "Perimeter and area of circles and composite shapes": ALG(
        "Area of Compound Shapes",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-18-area-of-compound-shapes/revision-guides",
        "Revise perimeters and areas of circles and compound shapes.",
        "Area of a Circle",
        "https://corbettmaths.com/2018/04/04/area-of-a-circle/",
        "Practise calculating circle areas. Use alongside compound shape questions.",
        "Circle Area Perimeter Compound Shapes"
    ),

    "Surface area and volume of spheres, pyramids and cones": ALG(
        "Spheres and Cones",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-16-spheres-and-cones/revision-guides",
        "Revise the surface area and volume of spheres, pyramids and cones.",
        "Surface Area and Volume",
        "https://corbettmaths.com/2021/07/05/surface-area-questions/",
        "Practise surface area of 3D solids, including spheres and cones.",
        "Surface Area Volume Spheres Pyramids Cones"
    ),

    "Surface area and volume of composite solids": ALG(
        "Surface Area",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-12-surface-area/revision-guides",
        "Revise surface area and volume calculations involving composite solids.",
        "Surface Area",
        "https://corbettmaths.com/2021/07/05/surface-area-questions/",
        "Practise surface area questions involving different solids.",
        "Composite Solids Surface Area Volume"
    ),

    "Arc lengths, sector angles and areas of sectors": ALG(
        "Sector Areas and Arc Lengths",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-17-sector-areas-and-arc-lengths/revision-guides",
        "Revise arc lengths, sector angles and areas of sectors.",
        "Area of a Sector",
        "https://corbettmaths.com/2018/04/04/area-of-a-sector/",
        "Practise finding the area of sectors.",
        "Arc Length Sector Area"
    ),

    "Similarity: length, area and volume scale factors": ALG(
        "Similar Shapes: Area and Volume",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-8-similar-shapes-area-and-volume/revision-guides",
        "Revise length, area and volume scale factors in similar shapes.",
        "Congruent and Similar Shapes",
        "https://corbettmaths.com/2019/08/28/congruent-and-similar-shapes-practice-questions/",
        "Practise similarity and scale factor questions.",
        "Similar Shapes Length Area Volume"
    ),

    "Pythagoras' theorem": ALG(
        "Pythagoras",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-9-pythagoras/revision-guides",
        "Revise using Pythagoras' theorem to find missing lengths.",
        "Pythagoras",
        "https://corbettmaths.com/2019/09/02/pythagoras-practice-questions/",
        "Complete the Pythagoras practice questions.",
        "Pythagoras"
    ),

    "Trigonometry in right-angled triangles": ALG(
        "SOHCAHTOA",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-19-sohcahtoa-trigonometry/revision-guides",
        "Revise sine, cosine and tangent in right-angled triangles.",
        "Trigonometry",
        "https://corbettmaths.com/2019/08/29/trigonometry-practice-questions/",
        "Practise using trigonometry to find missing sides and angles.",
        "Trigonometry SOHCAHTOA"
    ),

    "Pythagoras and trigonometry in 2D and 3D": ALG(
        "3D Pythagoras and Trigonometry",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-15-3d-pythagoras-and-trigonometry/revision-guides",
        "Revise applying Pythagoras and trigonometry in 2D and 3D.",
        "3D Pythagoras and Trigonometry",
        "https://corbettmaths.com/more/further-maths/",
        "Find the advanced 3D Pythagoras and trigonometry practice questions.",
        "3D Pythagoras Trigonometry"
    ),

    "Exact trigonometric values": ALG(
        "Exact Trig Values",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-20-exact-trig-values/revision-guides",
        "Revise exact sine, cosine and tangent values.",
        "Exact Trig Values",
        "https://corbettmaths.com/more/further-maths/",
        "Find exact trigonometric value practice questions.",
        "Exact Trigonometric Values"
    ),

    "Sine rule and cosine rule": ALG(
        "Sine Rule",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-12-the-sine-rule/revision-guides",
        "Revise using the sine rule and cosine rule to solve triangles.",
        "Sine Rule and Cosine Rule",
        "https://corbettmaths.com/2019/09/09/sine-rule-and-cosine-rule-practice-questions/",
        "Practise applying the sine rule and cosine rule.",
        "Sine Rule Cosine Rule"
    ),

    "Area of a triangle using ½ab sin C": ALG(
        "Finding the Area of Any Triangle",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-11-finding-the-area-of-any-triangle/revision-guides",
        "Revise finding triangle areas using ½ab sin C.",
        "Area of a Triangle",
        "https://corbettmaths.com/more/further-maths/",
        "Find the advanced trigonometric area of a triangle questions.",
        "Area of a Triangle Half AB Sin C"
    ),

    "Translations as vectors": ALG(
        "Vectors",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-21-vectors/revision-guides",
        "Revise representing translations using column vectors.",
        "Vectors",
        "https://corbettmaths.com/contents/",
        "Find vector translation practice questions.",
        "Translations Vectors"
    ),

    "Vector notation, addition and subtraction": ALG(
        "Vectors",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-21-vectors/revision-guides",
        "Revise vector notation, addition and subtraction.",
        "Vectors: Column",
        "https://corbettmaths.com/contents/",
        "Practise working with column vectors.",
        "Vector Addition Subtraction"
    ),

    "Scalar multiplication of vectors": ALG(
        "Vectors",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-21-vectors/revision-guides",
        "Revise multiplying vectors by scalar values.",
        "Vectors",
        "https://corbettmaths.com/contents/",
        "Find vector multiplication practice questions.",
        "Scalar Multiplication Vectors"
    ),

    "Vector diagrams, column vectors and geometric proof": ALG(
        "Vectors Proof Questions",
        "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-8-9-8-9-vectors-proof-questions/revision-guides",
        "Revise vector diagrams, column vectors and geometric proof.",
        "Vectors",
        "https://corbettmaths.com/contents/",
        "Find vector diagrams and proof practice questions.",
        "Vector Geometry Proof"
    ),
    
    "Recording outcomes and experimental frequencies": ALG(
        "Probability",
        "https://mathsgenie.co.uk/blog/probability-gcse-foundation-resit-guide",
        "Revise recording outcomes and calculating experimental probability.",
        "Probability",
        "https://corbettmaths.com/2019/09/02/probability-practice-questions/",
        "Practise calculating probabilities from recorded outcomes.",
        "Experimental Probability"
    ),

    "Frequency tables and frequency trees": ALG(
        "Frequency Trees",
        "https://mathsgenie.co.uk/blog/probability-gcse-foundation-resit-guide",
        "Revise using frequency tables and frequency trees to organise data.",
        "Frequency Trees",
        "https://corbettmaths.com/2019/09/09/frequency-trees-practice-questions/",
        "Complete the frequency tree practice questions.",
        "Frequency Trees"
    ),

    "Randomness, fairness and equally likely outcomes": ALG(
        "Probability",
        "https://mathsgenie.co.uk/blog/probability-gcse-foundation-resit-guide",
        "Understand randomness, fairness and equally likely outcomes.",
        "Probability",
        "https://corbettmaths.com/2019/09/02/probability-practice-questions/",
        "Practise questions involving fair and equally likely outcomes.",
        "Fairness Equally Likely Outcomes"
    ),

    "Expected outcomes and relative frequency": ALG(
        "Relative Frequency",
        "https://mathsgenie.co.uk/blog/probability-gcse-foundation-resit-guide",
        "Revise relative frequency and using probability to calculate expected outcomes.",
        "Relative Frequency",
        "https://corbettmaths.com/2019/09/05/relative-frequency-practice-questions/",
        "Practise relative frequency and estimating expected outcomes.",
        "Expected Frequency Relative Frequency"
    ),

    "Theoretical probability and the probability scale": ALG(
        "Probability",
        "https://mathsgenie.co.uk/blog/probability-gcse-foundation-resit-guide",
        "Revise theoretical probability and the probability scale from 0 to 1.",
        "Probability",
        "https://corbettmaths.com/2019/09/02/probability-practice-questions/",
        "Practise calculating theoretical probabilities.",
        "Theoretical Probability Probability Scale"
    ),

    "Exhaustive and mutually exclusive events": ALG(
        "Probability",
        "https://mathsgenie.co.uk/blog/probability-gcse-foundation-resit-guide",
        "Understand exhaustive and mutually exclusive events.",
        "Probability: OR Rule",
        "https://corbettmaths.com/contents/",
        "Find the OR rule resources and practise combining probabilities.",
        "Exhaustive Mutually Exclusive Events"
    ),

    "Systematic listing, grids and possibility spaces": ALG(
        "Sample Space Diagrams",
        "https://mathsgenie.co.uk/blog/probability-gcse-foundation-resit-guide",
        "Revise systematic listing and constructing sample space diagrams.",
        "Sample Space",
        "https://corbettmaths.com/2019/09/04/sample-space-practice-questions/",
        "Practise completing sample space diagrams.",
        "Sample Space Diagrams"
    ),

    "Venn diagrams and set notation": ALG(
        "Venn Diagrams",
        "https://mathsgenie.co.uk/blog/probability-gcse-foundation-resit-guide",
        "Revise Venn diagrams, intersections, unions and set notation.",
        "Venn Diagrams",
        "https://corbettmaths.com/2019/09/09/venn-diagrams-practice-questions/",
        "Practise using Venn diagrams to calculate probabilities.",
        "Venn Diagrams Set Notation"
    ),

    "Combined events and tree diagrams": ALG(
        "Probability Trees",
        "https://mathsgenie.co.uk/blog/probability-gcse-foundation-resit-guide",
        "Revise combined events and representing outcomes with tree diagrams.",
        "Tree Diagrams",
        "https://corbettmaths.com/2019/09/05/tree-diagrams-practice-questions/",
        "Practise calculating probabilities using tree diagrams.",
        "Combined Events Tree Diagrams"
    ),

    "Independent and dependent events": ALG(
        "Probability Trees",
        "https://mathsgenie.co.uk/blog/probability-gcse-foundation-resit-guide",
        "Understand the difference between independent and dependent events.",
        "Independent Events",
        "https://corbettmaths.com/2019/09/05/independent-events-practice-questions/",
        "Practise identifying and calculating independent events.",
        "Independent Dependent Events"
    ),

    "Conditional probability": ALG(
        "Conditional Probability",
        "https://mathsgenie.co.uk/blog/conditional-probability-gcse-maths",
        "Revise conditional probability using Venn diagrams and tree diagrams.",
        "Conditional Probability",
        "https://corbettmaths.com/2019/09/04/conditional-probability-practice-questions/",
        "Practise Higher-tier conditional probability questions.",
        "Conditional Probability"
    ),
    "Populations, samples and sampling methods": ALG(
        "Sampling",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise populations, samples and different sampling methods.",
        "Sampling",
        "https://corbettmaths.com/contents/",
        "Find sampling resources and practice questions.",
        "Sampling Methods"
    ),

    "Limitations and bias in sampling": ALG(
        "Sampling",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Understand sampling bias, limitations and how representative a sample is.",
        "Sampling",
        "https://corbettmaths.com/contents/",
        "Find sampling questions and consider the limitations of different methods.",
        "Sampling Bias Limitations"
    ),

    "Frequency tables and grouped data": ALG(
        "Frequency Tables",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise frequency tables, grouped data and class intervals.",
        "Frequency Tables",
        "https://corbettmaths.com/contents/",
        "Find frequency table and grouped data practice questions.",
        "Frequency Tables Grouped Data"
    ),

    "Bar charts, pie charts and pictograms": ALG(
        "Statistical Diagrams",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise interpreting and drawing bar charts, pie charts and pictograms.",
        "Statistical Diagrams",
        "https://corbettmaths.com/contents/",
        "Find practice questions on statistical diagrams.",
        "Bar Charts Pie Charts Pictograms"
    ),

    "Vertical line charts and time-series graphs": ALG(
        "Time Series",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise vertical line charts and interpreting time-series data.",
        "Time Series",
        "https://corbettmaths.com/contents/",
        "Find time-series and statistical graph resources.",
        "Time Series Graphs"
    ),

    "Histograms with equal class intervals": ALG(
        "Histograms",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise drawing and interpreting histograms with equal class widths.",
        "Histograms",
        "https://corbettmaths.com/contents/",
        "Find histogram practice questions.",
        "Histograms Equal Class Intervals"
    ),

    "Histograms with unequal class intervals": ALG(
        "Histograms",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise frequency density and histograms with unequal class widths.",
        "Histograms",
        "https://corbettmaths.com/contents/",
        "Practise using frequency density to draw and interpret histograms.",
        "Histograms Frequency Density"
    ),

    "Cumulative frequency graphs": ALG(
        "Cumulative Frequency",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise constructing and interpreting cumulative frequency graphs.",
        "Cumulative Frequency",
        "https://corbettmaths.com/contents/",
        "Find cumulative frequency practice questions.",
        "Cumulative Frequency Graphs"
    ),

    "Box plots": ALG(
        "Box Plots",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise drawing and interpreting box plots.",
        "Box Plots",
        "https://corbettmaths.com/contents/",
        "Find box plot practice questions.",
        "Box Plots"
    ),

    "Mean, median, mode and modal class": ALG(
        "Averages",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise calculating and interpreting averages, including modal class.",
        "Averages",
        "https://corbettmaths.com/contents/",
        "Practise finding the mean, median, mode and modal class.",
        "Mean Median Mode Modal Class"
    ),

    "Range, quartiles and interquartile range": ALG(
        "Quartiles and Interquartile Range",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise range, quartiles and calculating the interquartile range.",
        "Quartiles and Interquartile Range",
        "https://corbettmaths.com/contents/",
        "Find questions on quartiles and interquartile range.",
        "Range Quartiles Interquartile Range"
    ),

    "Comparing distributions and considering outliers": ALG(
        "Comparing Data",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Compare distributions using averages, spread and measures of dispersion.",
        "Comparing Distributions",
        "https://corbettmaths.com/contents/",
        "Find resources on comparing distributions and identifying outliers.",
        "Comparing Distributions Outliers"
    ),

    "Describing populations using statistics": ALG(
        "Averages and Spread",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Use statistical measures to describe and interpret populations.",
        "Averages",
        "https://corbettmaths.com/contents/",
        "Revise using averages and measures of spread to describe data.",
        "Describing Populations Statistics"
    ),

    "Scatter graphs and bivariate data": ALG(
        "Scatter Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise plotting and interpreting scatter graphs and bivariate data.",
        "Scatter Graphs",
        "https://corbettmaths.com/contents/",
        "Find scatter graph practice questions.",
        "Scatter Graphs Bivariate Data"
    ),

    "Correlation and the difference between correlation and causation": ALG(
        "Scatter Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Understand positive, negative and no correlation, and why correlation does not prove causation.",
        "Scatter Graphs",
        "https://corbettmaths.com/contents/",
        "Practise interpreting correlation and relationships between variables.",
        "Correlation Causation"
    ),

    "Lines of best fit, interpolation and extrapolation": ALG(
        "Scatter Graphs",
        "https://mathsgenie.co.uk/gcse/maths/edexcel",
        "Revise drawing lines of best fit and making predictions using interpolation and extrapolation.",
        "Scatter Graphs",
        "https://corbettmaths.com/contents/",
        "Practise using scatter graphs and lines of best fit.",
        "Lines of Best Fit Interpolation Extrapolation"
    )

};



