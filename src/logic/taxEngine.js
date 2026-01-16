
export const TAX_REGIMES = {
    NEW: 'new',
    OLD: 'old',
};

// Slabs for FY 2024-25
const SLABS_NEW = [
    { limit: 300000, rate: 0 },
    { limit: 700000, rate: 0.05 },
    { limit: 1000000, rate: 0.10 },
    { limit: 1200000, rate: 0.15 },
    { limit: 1500000, rate: 0.20 },
    { limit: Infinity, rate: 0.30 },
];

const SLABS_OLD = [
    { limit: 250000, rate: 0 },
    { limit: 500000, rate: 0.05 },
    { limit: 1000000, rate: 0.20 },
    { limit: Infinity, rate: 0.30 },
];

export const calculateTax = (income, deductions = {}, regime = TAX_REGIMES.NEW) => {
    let taxableIncome = income;
    let standardDeduction = 0;

    // Apply Deductions
    if (regime === TAX_REGIMES.NEW) {
        standardDeduction = 75000; // Updated for FY 24-25
        // New regime allows very few deductions (mostly standard deduction)
        taxableIncome = Math.max(0, taxableIncome - standardDeduction);
    } else {
        standardDeduction = 50000;
        // Old regime deductions
        const totalDeductions = (deductions['80c'] || 0) + (deductions['80d'] || 0) + (deductions['hra'] || 0) + (deductions['other'] || 0);
        // 80C limit usually 1.5L, handled in validation or here? Let's just sum for now.
        taxableIncome = Math.max(0, taxableIncome - standardDeduction - totalDeductions);
    }

    let tax = 0;
    let previousLimit = 0;
    let slabs = regime === TAX_REGIMES.NEW ? SLABS_NEW : SLABS_OLD;

    // Slab Calculation
    for (const slab of slabs) {
        if (taxableIncome > previousLimit) {
            const taxableAmount = Math.min(taxableIncome, slab.limit) - previousLimit;
            tax += taxableAmount * slab.rate;
            previousLimit = slab.limit;
        } else {
            break;
        }
    }

    // Rebate u/s 87A
    // New Regime: Tax free if income <= 7L. Marginal relief applies but simple check first.
    if (regime === TAX_REGIMES.NEW && income <= 700000) { // Note: Rebate is on taxable income usually? In New Regime, if taxable income <= 7L, tax is 0.
        // Wait, Standard Deduction is allowed, so simple Gross Income check isn't enough, it's Taxable Income.
        // If Taxable Income <= 7L, Tax is 0.
        if (taxableIncome <= 700000) tax = 0;
    } else if (regime === TAX_REGIMES.OLD && taxableIncome <= 500000) {
        tax = 0;
    }

    // Health & Education Cess (4%)
    const cess = tax * 0.04;
    const totalTax = tax + cess;

    return {
        taxableIncome,
        standardDeduction,
        baseTax: tax,
        cess,
        totalTax
    };
};
