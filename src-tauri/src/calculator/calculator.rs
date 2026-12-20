use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::f64::consts::E;

pub(crate) struct Calculator {
    total_visitors: usize,
    non_alcoholic_visitors: usize,
    duration_hours: f64,
    drinks_per_person_hour: f64, // average drinks consumed pp/hour
    buffer: f64, // additional percentage as decimal
    peak_amplitude: f64, // strength of the consumption peak
    drinks: Vec<CalculatorDrink>,
}

impl Calculator {
    pub fn new(
        total_visitors: usize,
        non_alcoholic_visitors: usize,
        duration_hours: f64,
        drinks_per_person_hour: f64,
        buffer: f64,
        peak_amplitude: f64,
        drinks: Vec<CalculatorDrink>,
    ) -> Self {
        Self {
            total_visitors,
            non_alcoholic_visitors,
            duration_hours,
            drinks_per_person_hour,
            buffer,
            peak_amplitude,
            drinks,
        }
    }

    pub fn run(&self) -> Result<HashMap<String, f64>, CalculatorError> {
        todo!()
    }
    fn calculate_expected_drinks_per_person(&self) -> f64 {
        todo!()
    }

    // --------------------------------------------------
    // Drink distribution
    // --------------------------------------------------

    /// Distributes drinks among a group of visitors.
    fn distribute_drinks(
        &self,
        total_drinks: f64,
        drinks: &[CalculatorDrink],
        totals: &mut HashMap<String, f64>,
    ) -> Result<(), CalculatorError> {
        todo!()
    }

    /// Distributes a given number of drinks based on
    /// their popularity scores.
    fn distribute_drinks_by_reference(
        &self,
        total_drinks: f64,
        drinks: &[&CalculatorDrink],
        totals: &mut HashMap<String, f64>,
    ) -> Result<(), CalculatorError> {
        todo!()
    }

    // --------------------------------------------------
    // Validation
    // --------------------------------------------------

    fn validate(&self) -> Result<(), CalculatorError> {
        todo!()
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub(crate) struct CalculatorDrink {
    pub name: String,
    pub popularity_score: f64, // relative popularity score
    pub abv: f64, // ABV as decimal
    pub ingredients: HashMap<String, f64>, // ingredient quantities in liters per serving
}

impl CalculatorDrink {
    pub fn new(
        name: String,
        popularity_score: f64,
        abv: f64,
        ingredients: HashMap<String, f64>,
    ) -> Self {
        Self {
            name,
            popularity_score,
            abv,
            ingredients,
        }
    }
}

#[derive(Debug)]
pub(crate) enum CalculatorError {
    InvalidVisitorCount,
    InvalidDuration,
    InvalidConsumptionRate,
    InvalidBuffer,
    InvalidPeakAmplitude,
    InvalidPopularity,
    InvalidAbv,
    InvalidIngredientQuantity,
    NoEligibleDrinks,
    NoNonAlcoholicDrinks,
}

impl std::fmt::Display for CalculatorError {
    fn fmt(
        &self,
        f: &mut std::fmt::Formatter<'_>,
    ) -> std::fmt::Result {
        let message = match self {
            Self::InvalidVisitorCount =>
                "Non-alcoholic visitors exceed total visitors",

            Self::InvalidDuration =>
                "Event duration must be greater than zero",

            Self::InvalidConsumptionRate =>
                "Consumption rate must be finite and non-negative",

            Self::InvalidBuffer =>
                "Buffer must be finite and non-negative",

            Self::InvalidPeakAmplitude =>
                "Peak amplitude must be finite and non-negative",

            Self::InvalidPopularity =>
                "Popularity scores must be non-negative and their sum must be positive",

            Self::InvalidAbv =>
                "ABV must be between 0.0 and 1.0",

            Self::InvalidIngredientQuantity =>
                "Ingredient quantities must be finite and non-negative",

            Self::NoEligibleDrinks =>
                "No eligible drinks available for distribution",

            Self::NoNonAlcoholicDrinks =>
                "No non-alcoholic drinks available for non-alcoholic visitors",
        };

        write!(f, "{}", message)
    }
}

impl std::error::Error for CalculatorError {}