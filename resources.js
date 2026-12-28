
// LOCKIN — Pearson Edexcel GCSE Maths Higher resources
// Three resource cards for every Number subtopic.

const makeResource = (provider, title, description, url) => ({
    provider,
    title,
    description,
    url
});

const MG = (title, url, description) =>
    makeResource("MATHS GENIE", title, description, url);

const CM = (title, seconds, description) =>
    makeResource(
        "CORBETTMATHS",
        title,
        description,
        `https://www.youtube.com/watch?v=6Az0ePFScLs&t=${seconds}s`
    );

const MB = (title, url, description) =>
    makeResource("MR BARTON MATHS", title, description, url);

window.LOCKIN_RESOURCES = {

    "Ordering positive and negative numbers": [
        MG("Negative Numbers",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-8-negative-numbers",
            "Revise comparing, ordering and calculating with negative numbers."),
        CM("Negative Numbers", 1826,
            "Watch the section on negative numbers in the revision video."),
        MB("Negative Numbers Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/2.%20Grade%20D/54_negative-numbers.pdf",
            "Try exam-style questions involving negative numbers.")
    ],

    "Four operations and place value": [
        MG("Place Value",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-6-place-value",
            "Revise place value and the value of digits."),
        CM("Place Value", 2078,
            "Watch the place value section of the revision video."),
        MB("Place Value Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/3.%20Grade%20C/53_place-value.pdf",
            "Practise questions involving place value.")
    ],

    "Order of operations and inverse operations": [
        MG("BIDMAS",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-10-bidmas",
            "Practise choosing the correct order for calculations."),
        CM("Order of Operations", 448,
            "Watch the section on BODMAS and order of operations."),
        MB("Powers, Roots and BIDMAS Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/2.%20Grade%20D/24_powers_roots_bidmas2.pdf",
            "Practise BIDMAS, powers and roots.")
    ],

    "Factors, multiples, primes, HCF and LCM": [
        MG("Prime Factors, HCF and LCM",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-3-prime-factors-hcf-and-lcm",
            "Revise factors, multiples, prime numbers, HCF and LCM."),
        CM("LCM and HCF", 2865,
            "Watch the section on lowest common multiples and highest common factors."),
        MB("Factors, Multiples and Primes Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/2.%20Grade%20D/23_factors-multiples-primes2.pdf",
            "Practise identifying factors, multiples and primes.")
    ],

    "Prime factorisation": [
        MG("Prime Factors, HCF and LCM",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-4-4-3-prime-factors-hcf-and-lcm",
            "Practise expressing numbers as products of prime factors."),
        CM("Product of Prime Factors", 2950,
            "Watch the section on writing numbers as products of primes."),
        MB("HCF, LCM and Product of Primes",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/3.%20Grade%20C/52_hcf-lcm-product-of-primes.pdf",
            "Try exam questions on prime factorisation.")
    ],

    "Systematic listing and the product rule for counting": [
        MG("The Product Rule for Counting",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-3-the-product-rule-for-counting",
            "Practise systematic listing and counting combinations."),
        CM("Product Rule for Counting", 8632,
            "Watch the section on the product rule for counting."),
        MB("GCSE Maths Takeaway — Number",
            "https://mrbartonmaths.com/gcse-maths-takeaway/",
            "Browse Mr Barton's Number resources. There isn't a dedicated product-rule worksheet in the GCSE Takeaway collection.")
    ],

    "Powers, roots and estimating powers and roots": [
        MG("Powers and Roots",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-1-1-9-powers-and-roots",
            "Revise powers, square roots and cube roots."),
        CM("Powers and Roots", 2751,
            "Watch the section on square numbers, cubes and roots."),
        MB("Powers, Roots and BIDMAS Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/2.%20Grade%20D/24_powers_roots_bidmas2.pdf",
            "Practise powers and roots. For estimation, also use the dedicated resource below.")
    ],

    "Integer and fractional indices": [
        MG("Fractional and Negative Indices",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-2-fractional-and-negative-indices",
            "Revise integer, negative and fractional indices."),
        CM("Indices", 2047,
            "Watch the section on index laws and powers."),
        MB("Fractional and Negative Indices Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/4.%20Grades%20B%20to%20A-star/94_fractional-and-negative-indices.pdf",
            "Practise higher-tier index questions.")
    ],

    "Exact calculations with fractions and multiples of π": [
        MG("Fractions",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-2-fractions",
            "Practise exact calculations with fractions."),
        CM("Fractions", 193,
            "Watch the fractions section of the Higher revision video."),
        MB("Operations with Fractions Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/2.%20Grade%20D/27_fractions_adding_subtracting_multiplying-and-dividing2.pdf",
            "Practise adding, subtracting, multiplying and dividing fractions.")
    ],

    "Surds: simplifying and rationalising denominators": [
        MG("Surds",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-1-surds",
            "Revise simplifying surds and rationalising denominators."),
        CM("Surds", 7833,
            "Watch the section on surds in the Higher revision video."),
        MB("Surds Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/4.%20Grades%20B%20to%20A-star/95_surds.pdf",
            "Practise higher-tier surd questions.")
    ],

    "Standard form": [
        MG("Standard Form",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-5-5-4-standard-form",
            "Revise converting, multiplying and dividing numbers in standard form."),
        CM("Standard Form", 3592,
            "Watch the standard form section of the Higher revision video."),
        MB("Standard Form Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/4.%20Grades%20B%20to%20A-star/82_standard-form%20(1).pdf",
            "Try exam-style standard form questions.")
    ],

    "Fractions, decimals and recurring decimals": [
        MG("Recurring Decimals to Fractions",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-6-6-1-recurring-decimals-to-fractions",
            "Practise converting recurring decimals into fractions."),
        CM("Recurring Decimals", 1040,
            "Watch the section on recurring decimals in the Higher revision video."),
        MB("Recurring Decimals Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/4.%20Grades%20B%20to%20A-star/93_recurring-decimals-into-fractions.pdf",
            "Practise converting recurring decimals into fractions.")
    ],

    "Fractions in ratio problems": [
        MG("Fractions of an Amount",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-4-fractions-of-an-amount",
            "Practise finding fractions of quantities in problems."),
        CM("Fractions of Amounts", 4883,
            "Watch the fractions section of the revision video."),
        MB("Ratio Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/2.%20Grade%20D/28_ratio2.pdf",
            "Practise sharing amounts in a ratio and connecting ratios with fractions.")
    ],

    "Fractions and percentages as operators": [
        MG("Fractions, Decimals and Percentages",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-2-2-5-fractions-decimals-and-percentages",
            "Revise fractions and percentages as operators."),
        CM("Percentages", 4463,
            "Watch the percentages section of the Higher revision video."),
        MB("Percentages Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/3.%20Grade%20C/51_percentages.pdf",
            "Practise finding percentages of amounts.")
    ],

    "Units and compound measures": [
        MG("Conversions and Units",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-10-conversions-and-units",
            "Revise converting between units and working with measurements."),
        CM("Units", 13127,
            "Watch the section on units in the Higher revision video."),
        MB("Mr Barton Maths — Standards and Units",
            "https://mrbartonmaths.com/standards-units/",
            "Explore supplementary activities involving number, measurement and units. This isn't a dedicated GCSE compound-measures worksheet.")
    ],

    "Estimation and checking calculations": [
        MG("Estimating",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-3-estimating",
            "Practise estimating calculations and checking whether answers are sensible."),
        CM("Estimation", 1599,
            "Watch the estimation section of the Higher revision video."),
        MB("Estimation Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/3.%20Grade%20C/55_estimation.pdf",
            "Try estimation questions and check your answers.")
    ],

    "Rounding, truncation and error intervals": [
        MG("Error Intervals",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-3-3-1-error-intervals",
            "Revise accuracy, rounding and error intervals."),
        CM("Error Intervals", 7242,
            "Watch the section on error intervals in the Higher revision video."),
        MB("Estimation Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/3.%20Grade%20C/55_estimation.pdf",
            "Use this as supplementary practice for rounding and checking calculations.")
    ],

    "Upper and lower bounds": [
        MG("Bounds",
            "https://mathsgenie.co.uk/gcse/maths/edexcel/grade-7-7-2-bounds",
            "Practise finding upper and lower bounds and using them in calculations."),
        CM("Bounds", 7533,
            "Watch the section on bounds in the Higher revision video."),
        MB("Upper and Lower Bounds Worksheet",
            "https://www.mrbartonmaths.com/resources/GCSE%20Revision/GCSE%20Maths%20Takeaway/4.%20Grades%20B%20to%20A-star/97_upper-and-lower-bounds.pdf",
            "Practise higher-tier bounds questions.")
    ]
};
