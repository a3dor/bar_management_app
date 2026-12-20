use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::f64::consts::E;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub(crate) struct Calculator {
    total_visitors: usize,
    non_alcoholic_visitors: usize,
    duration_hours: f64,
    drinks_per_person_hour: f64, // average drinks consumed pp/hour
    buffer: f64, // additional percentage as decimal
    peak_amplitude: f64, // strength of the consumption peak
    peak_width_pct: f64, // peak width as percentage of duration
    peak_position_pct: f64, // peak timing as percentage of duration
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
        peak_width_pct: f64,
        peak_position_pct: f64,
        drinks: Vec<CalculatorDrink>,
    ) -> Self {
        Self {
            total_visitors,
            non_alcoholic_visitors,
            duration_hours,
            drinks_per_person_hour,
            buffer,
            peak_amplitude,
            peak_width_pct,
            peak_position_pct,
            drinks,
        }
    }

    pub fn run(&self) -> Result<HashMap<String, f64>, CalculatorError> {
        self.validate()?;

        if self.total_visitors == 0 {
            return Ok(HashMap::new());
        }

        // Calculate expected drinks per person over the event.
        let drinks_per_person =
            self.calculate_expected_drinks_per_person();

        let alcoholic_visitors =
            self.total_visitors - self.non_alcoholic_visitors;

        let mut ingredient_totals: HashMap<String, f64> =
            HashMap::new();

        // Group 1: Visitors who may consume alcoholic drinks.
        if alcoholic_visitors > 0 {
            let total_drinks =
                alcoholic_visitors as f64 * drinks_per_person;

            self.distribute_drinks(
                total_drinks,
                &self.drinks,
                &mut ingredient_totals,
            )?;
        }

        // Group 2: Visitors who exclusively consume
        // non-alcoholic drinks.
        if self.non_alcoholic_visitors > 0 {
            let non_alcoholic_drinks: Vec<&CalculatorDrink> =
                self.drinks
                    .iter()
                    .filter(|drink| drink.abv == 0.0)
                    .collect();

            if non_alcoholic_drinks.is_empty() {
                return Err(
                    CalculatorError::NoNonAlcoholicDrinks
                );
            }

            let total_drinks =
                self.non_alcoholic_visitors as f64
                    * drinks_per_person;

            self.distribute_drinks_by_reference(
                total_drinks,
                &non_alcoholic_drinks,
                &mut ingredient_totals,
            )?;
        }

        // Apply buffer to the final ingredient quantities.
        if self.buffer > 0.0 {
            let multiplier = 1.0 + self.buffer;

            for quantity in ingredient_totals.values_mut() {
                *quantity *= multiplier;
            }
        }

        Ok(ingredient_totals)
    }

    fn calculate_expected_drinks_per_person(&self) -> f64 {
        const STEPS: usize = 120;

        let duration = self.duration_hours;

        let peak_position = duration * (self.peak_position_pct / 100.0);
        let sigma = (duration * (self.peak_width_pct / 100.0)).max(0.001);

        let step_size = duration / STEPS as f64;

        let mut integral = 0.0;

        for i in 0..=STEPS {
            let t = i as f64 * step_size;

            let distance = t - peak_position;

            let gaussian = E.powf(
                -(distance * distance)
                    / (2.0 * sigma * sigma)
            );

            let intensity = self.drinks_per_person_hour
                * (1.0 + self.peak_amplitude * gaussian);

            // Simpson's rule weights:
            // 1, 4, 2, 4, 2, ..., 4, 1
            let weight = if i == 0 || i == STEPS {
                1.0
            } else if i % 2 == 0 {
                2.0
            } else {
                4.0
            };

            integral += weight * intensity;
        }

        integral * step_size / 3.0
    }

    fn distribute_drinks(
        &self,
        total_drinks: f64,
        drinks: &[CalculatorDrink],
        totals: &mut HashMap<String, f64>,
    ) -> Result<(), CalculatorError> {
        let references: Vec<&CalculatorDrink> =
            drinks.iter().collect();

        self.distribute_drinks_by_reference(
            total_drinks,
            &references,
            totals,
        )
    }

    fn distribute_drinks_by_reference(
        &self,
        total_drinks: f64,
        drinks: &[&CalculatorDrink],
        totals: &mut HashMap<String, f64>,
    ) -> Result<(), CalculatorError> {
        if drinks.is_empty() {
            return Err(CalculatorError::NoEligibleDrinks);
        }

        let total_popularity: f64 = drinks
            .iter()
            .map(|drink| drink.popularity_score)
            .sum();

        if total_popularity <= 0.0 {
            return Err(CalculatorError::InvalidPopularity);
        }

        for drink in drinks {
            let drink_share =
                drink.popularity_score / total_popularity;

            let expected_servings =
                total_drinks * drink_share;

            // Ingredient quantities are specified in liters
            // per serving.
            for (ingredient, quantity_per_serving)
            in &drink.ingredients
            {
                let total_quantity =
                    expected_servings * quantity_per_serving;

                *totals
                    .entry(ingredient.clone())
                    .or_insert(0.0) += total_quantity;
            }
        }

        Ok(())
    }

    fn validate(&self) -> Result<(), CalculatorError> {
        if self.non_alcoholic_visitors > self.total_visitors {
            return Err(
                CalculatorError::InvalidVisitorCount
            );
        }

        if !self.duration_hours.is_finite()
            || self.duration_hours <= 0.0
        {
            return Err(CalculatorError::InvalidDuration);
        }

        if !self.drinks_per_person_hour.is_finite()
            || self.drinks_per_person_hour < 0.0
        {
            return Err(CalculatorError::InvalidConsumptionRate);
        }

        if !self.buffer.is_finite() || self.buffer < 0.0 {
            return Err(CalculatorError::InvalidBuffer);
        }

        if !self.peak_amplitude.is_finite()
            || self.peak_amplitude < 0.0
        {
            return Err(CalculatorError::InvalidPeakAmplitude);
        }

        if !self.peak_width_pct.is_finite()
            || !(0.0..=100.0).contains(&self.peak_width_pct)
        {
            return Err(CalculatorError::InvalidPeakAmplitude);
        }

        if !self.peak_position_pct.is_finite()
            || !(0.0..=100.0).contains(&self.peak_position_pct)
        {
            return Err(CalculatorError::InvalidPeakAmplitude);
        }

        for drink in &self.drinks {
            if !drink.popularity_score.is_finite()
                || drink.popularity_score < 0.0
            {
                return Err(
                    CalculatorError::InvalidPopularity
                );
            }

            if !drink.abv.is_finite()
                || !(0.0..=1.0).contains(&drink.abv)
            {
                return Err(CalculatorError::InvalidAbv);
            }

            for quantity in drink.ingredients.values() {
                if !quantity.is_finite() || *quantity < 0.0 {
                    return Err(
                        CalculatorError::InvalidIngredientQuantity
                    );
                }
            }
        }

        if self.total_visitors > 0
            && self.drinks.is_empty()
        {
            return Err(CalculatorError::NoEligibleDrinks);
        }

        Ok(())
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

#[tauri::command]
pub fn run_calculator(
    total_visitors: usize,
    non_alcoholic_visitors: usize,
    duration_hours: f64,
    drinks_per_person_hour: f64,
    buffer: f64,
    peak_amplitude: f64,
    peak_width_pct: f64,
    peak_position_pct: f64,
    drinks: Vec<CalculatorDrink>,
) -> Result<HashMap<String, f64>, String> {
    let calculator = Calculator::new(
        total_visitors,
        non_alcoholic_visitors,
        duration_hours,
        drinks_per_person_hour,
        buffer,
        peak_amplitude,
        peak_width_pct,
        peak_position_pct,
        drinks,
    );
    calculator.run().map_err(|err| err.to_string())
}