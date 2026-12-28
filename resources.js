
const makeResource = (provider, title, description, url) => ({
    provider, title, description, url
});

const MG = (title, url, description) =>
    makeResource("MATHS GENIE", title, description, url);

const CM = (title, url, description) =>
    makeResource("CORBETTMATHS", title, description, url);


const MB = topic =>
    makeResource(
        "MR BARTON MATHS",
        "Edexcel Higher Exam Questions",
        `Open GCSE Edexcel Higher exam questions for ${topic}, including mark schemes and worked solutions.`,
        `https://mrbartonmaths.com/ultimate-exam-question-finder/#qual=gcse&board=Edexcel&tier=H&q=${encodeURIComponent(topic)}`
    );

window.LOCKIN_RESOURCES = {

    "Ordering positive and negative numbers": [
        MG("Negative Numbers",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-8-negative-numbers",
            "Revise comparing and ordering negative numbers."),
        CM("Ordering Numbers",
            "https://corbettmaths.com/2019/09/02/ordering-numbers-practice-questions/",
            "Complete the ordering numbers practice questions."),
        MB("Ordering positive and negative numbers")
    ],

    "Four operations and place value": [
        MG("Place Value",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-6-place-value",
            "Revise place value and the four operations."),
        CM("Using Calculations",
            "https://corbettmaths.com/2019/09/02/using-calculations-practice-questions/",
            "Practise calculations using the four operations."),
        MB("Four operations and place value")
    ],

    "Order of operations and inverse operations": [
        MG("Powers and Roots",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-9-powers-and-roots",
            "Revise calculations involving powers and roots."),
        CM("Order of Operations",
            "https://corbettmaths.com/2019/09/02/order-of-operations-practice-questions/",
            "Practise using BIDMAS correctly."),
        MB("Order of operations and inverse operations")
    ],

    "Factors, multiples, primes, HCF and LCM": [
        MG("Prime Factors, HCF and LCM",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-3-prime-factors-hcf-and-lcm",
            "Revise factors, multiples, primes, HCF and LCM."),
        CM("Multiples, Factors and Primes",
            "https://corbettmaths.com/2019/09/02/multiples-factors-and-primes-practice-questions/",
            "Practise identifying factors, multiples and primes."),
        MB("Factors, multiples, primes, HCF and LCM")
    ],

    "Prime factorisation": [
        MG("Prime Factors, HCF and LCM",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-3-prime-factors-hcf-and-lcm",
            "Revise expressing numbers as products of prime factors."),
        CM("Product of Primes, LCM and HCF",
            "https://corbettmaths.com/2019/09/02/product-of-primes-lcm-hcf-practice-questions/",
            "Practise prime factor decomposition."),
        MB("Prime factorisation")
    ],

    "Systematic listing and the product rule for counting": [
        MG("The Product Rule for Counting",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-3-the-product-rule-for-counting",
            "Revise systematic listing and counting combinations."),
        CM("Product Rule for Counting",
            "https://corbettmaths.com/2019/10/17/product-rule-for-counting-practice-questions/",
            "Complete the product rule practice questions."),
        MB("Systematic listing and the product rule for counting")
    ],

    "Powers, roots and estimating powers and roots": [
        MG("Powers and Roots",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-9-powers-and-roots",
            "Revise powers, square roots and cube roots."),
        CM("Square Numbers and Square Roots",
            "https://corbettmaths.com/2019/09/02/square-numbers-and-square-roots-practice-questions/",
            "Practise square numbers and roots. Use this alongside the estimation topic."),
        MB("Powers, roots and estimating powers and roots")
    ],

    "Integer and fractional indices": [
        MG("Fractional and Negative Indices",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-2-fractional-and-negative-indices",
            "Revise integer, negative and fractional indices."),
        CM("Indices",
            "https://corbettmaths.com/2019/09/02/indices-practice-questions/",
            "Practise index laws and powers."),
        MB("Integer and fractional indices")
    ],

    "Exact calculations with fractions and multiples of π": [
        MG("Fractions",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-2-fractions",
            "Practise exact calculations with fractions."),
        CM("Multiplying Fractions",
            "https://corbettmaths.com/2019/09/02/multiplying-fractions-practice-questions/",
            "Practise fraction calculations. This is supplementary to exact calculations involving π."),
        MB("Exact calculations with fractions and multiples of pi")
    ],

    "Surds: simplifying and rationalising denominators": [
        MG("Surds",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-1-surds",
            "Revise simplifying surds and rationalising denominators."),
        CM("Surds",
            "https://corbettmaths.com/2019/08/29/surds-practice-questions/",
            "Practise simplifying and working with surds."),
        MB("Surds: simplifying and rationalising denominators")
    ],

    "Standard form": [
        MG("Standard Form",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-4-standard-form",
            "Revise converting, multiplying and dividing numbers in standard form."),
        CM("Standard Form",
            "https://corbettmaths.com/2019/08/29/standard-form-practice-questions/",
            "Complete the standard form practice questions."),
        MB("Standard form")
    ],

    "Fractions, decimals and recurring decimals": [
        MG("Recurring Decimals to Fractions",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-1-recurring-decimals-to-fractions",
            "Practise converting recurring decimals into fractions."),
        CM("Recurring Decimals",
            "https://corbettmaths.com/2018/04/04/recurring-decimals/",
            "Complete the recurring decimals practice questions."),
        MB("Fractions, decimals and recurring decimals")
    ],

    "Fractions in ratio problems": [
        MG("Fractions of an Amount",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-4-fractions-of-an-amount",
            "Practise finding fractions of quantities."),
        CM("Fraction of Amounts",
            "https://corbettmaths.com/2019/08/29/fraction-of-amounts-practice-questions/",
            "Practise finding fractions of amounts in problems."),
        MB("Fractions in ratio problems")
    ],

    "Fractions and percentages as operators": [
        MG("Fractions, Decimals and Percentages",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-5-fractions-decimals-and-percentages",
            "Revise fractions, decimals and percentages."),
        CM("Percentages and Fractions",
            "https://corbettmaths.com/2019/08/29/percentages-and-fractions-practice-questions/",
            "Practise calculations involving fractions and percentages."),
        MB("Fractions and percentages as operators")
    ],

    "Units and compound measures": [
        MG("Conversions and Units",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-10-conversions-and-units",
            "Revise converting units and working with measurements."),
        CM("Metric Units",
            "https://corbettmaths.com/2019/09/09/metric-units-practice-questions/",
            "Practise metric unit conversions. This is a units worksheet rather than a full compound-measures worksheet."),
        MB("Units and compound measures")
    ],

    "Estimation and checking calculations": [
        MG("Estimating",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-3-estimating",
            "Practise estimating calculations and checking answers."),
        CM("Estimation",
            "https://corbettmaths.com/2019/09/02/estimation-practice-questions/",
            "Complete the estimation practice questions."),
        MB("Estimation and checking calculations")
    ],

    "Rounding, truncation and error intervals": [
        MG("Error Intervals",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-1-error-intervals",
            "Revise rounding, accuracy and error intervals."),
        CM("Rounding",
            "https://corbettmaths.com/2019/08/29/rounding-practice-questions/",
            "Practise rounding. Corbettmaths also links to error interval practice."),
        MB("Rounding, truncation and error intervals")
    ],

    "Upper and lower bounds": [
        MG("Bounds",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-2-bounds",
            "Practise finding upper and lower bounds."),
        CM("Limits of Accuracy",
            "https://corbettmaths.com/2018/04/04/limits-of-accuracy/",
            "Practise limits of accuracy and error intervals."),
        MB("Upper and lower bounds")
    ]
};
