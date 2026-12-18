use std::collections::BTreeMap;
use serde::{Deserialize, Serialize};

/// Streuung (σ) der Lognormalverteilung des Pro-Kopf-Konsums.
const CONSUMPTION_SIGMA: f64 = 0.5;

/// Alkoholvolumen (Liter) eines "Referenzdrinks" (~12,6 g reiner Alkohol).
const REFERENCE_ALCOHOL_LITERS: f64 = 0.016;

/// Wie stark der Alkoholgehalt den Konsum dämpft (0 = gar nicht, 1 = proportional).
const ALCOHOL_ELASTICITY: f64 = 0.5;

/// Grenzen des Dämpfungsfaktors, damit Ausreißer die Rechnung nicht dominieren.
const MIN_STRENGTH_FACTOR: f64 = 0.6;
const MAX_STRENGTH_FACTOR: f64 = 1.4;

/// Gesamtmenge pro Zutat in Litern (sortiert nach Zutatenname).
pub type IngredientTotals = BTreeMap<String, f64>;

pub(crate) struct Calculator {
    pub bar_name: String,
    pub drinks: Vec<CalculatorDrink>,
    pub buffer: f32,             // decimal percentage
    pub number_of_drinkers: u16, // number of people at the event that use the bar
    pub drink_amount: u8,        // Drinks pro Stunde der häufigsten Trinkergruppe (Modus)
    pub event_duration: u8,      // in Stunden
}

impl Calculator {
    fn new(
        bar_name: String,
        drinks: Vec<CalculatorDrink>,
        buffer: f32,
        number_of_drinkers: u16,
        drink_amount: u8,
        event_duration: u8,
    ) -> Self {
        Self { bar_name, drinks, buffer, number_of_drinkers, drink_amount, event_duration }
    }

    /// Berechnet die benötigte Gesamtmenge (in Litern) je Zutat für das gesamte Event.
    ///
    /// Ablauf:
    /// 1. Pro Drink wird ein Nachfrage-Gewicht aus Popularität × Alkohol-Dämpfung bestimmt.
    /// 2. Die Gesamtzahl der Drinks ergibt sich aus Personenzahl, mittlerem Konsum
    ///    (aus dem Modus abgeleitet), Dauer und mittlerer Alkohol-Dämpfung.
    /// 3. Die Drinks werden anteilig nach Gewicht verteilt und in Zutatmengen umgerechnet.
    /// 4. Der Puffer wird aufgeschlagen.
    pub fn run(&self) -> IngredientTotals {
        if self.drinks.is_empty() {
            return IngredientTotals::new();
        }

        let demands: Vec<DrinkDemand> = self.drinks.iter().map(DrinkDemand::from_drink).collect();

        let total_drinks = self.total_drink_count(&demands);
        let total_weight: f64 = demands.iter().map(|d| d.weight()).sum();
        let buffer_factor = 1.0 + f64::from(self.buffer).max(0.0);

        let mut totals = IngredientTotals::new();
        for (drink, demand) in self.drinks.iter().zip(&demands) {
            let servings = total_drinks * demand.weight() / total_weight;
            for (amount_liters, ingredient) in &drink.ingredients {
                *totals.entry(normalize_ingredient(ingredient)).or_insert(0.0) +=
                    amount_liters * servings * buffer_factor;
            }
        }
        totals
    }

    /// Gesamtzahl der Drinks über das Event.
    ///
    /// Mittlere Rate = Modus × exp(1,5·σ²) (Lognormalverteilung), anschließend skaliert
    /// mit dem popularitätsgewichteten Mittel der Alkohol-Dämpfung: Je stärker das
    /// Sortiment, desto weniger wird insgesamt getrunken.
    fn total_drink_count(&self, demands: &[DrinkDemand]) -> f64 {
        let mean_rate_per_hour = f64::from(self.drink_amount) * mode_to_mean_ratio();
        let base = f64::from(self.number_of_drinkers)
            * mean_rate_per_hour
            * f64::from(self.event_duration);

        base * average_strength_factor(demands)
    }

    pub fn run_calculator(&self) -> IngredientTotals {
        self.run()
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub(crate) struct CalculatorDrink {
    pub name: String,
    pub ingredients: Vec<(f64, String)>, // (Menge in Litern, Zutat)
    pub popularity: u8,                  // popularity from 0-5
}

impl CalculatorDrink {
    fn new(name: String, ingredients: Vec<(f64, String)>, popularity: u8) -> Self {
        let popularity: u8 = popularity.min(5);
        Self { name, ingredients, popularity }
    }

    /// Reines Alkoholvolumen (Liter) einer Portion.
    fn alcohol_liters(&self) -> f64 {
        self.ingredients
            .iter()
            .map(|(amount, name)| amount * alcohol_by_volume(name))
            .sum()
    }
}

/// Zwischenergebnis pro Drink: Beliebtheit und Alkohol-Dämpfung getrennt gehalten,
/// weil die Gesamtmenge nur von der Dämpfung (gewichtet mit der Beliebtheit),
/// die Verteilung aber von beiden Faktoren abhängt.
struct DrinkDemand {
    popularity_weight: f64,
    strength_factor: f64,
}

impl DrinkDemand {
    fn from_drink(drink: &CalculatorDrink) -> Self {
        Self {
            popularity_weight: match_drink_popularity(drink.popularity),
            strength_factor: strength_factor(drink.alcohol_liters()),
        }
    }

    /// Relatives Gewicht für die Verteilung der Drinks.
    fn weight(&self) -> f64 {
        self.popularity_weight * self.strength_factor
    }
}

// ---------------------------------------------------------------------------
// Hilfsfunktionen
// ---------------------------------------------------------------------------

/// Bildet den Popularitätsscore (0–5) auf ein relatives Nachfrage-Gewicht ab.
/// 0–1: wenig, 2–3: mittel, 4–5: hoch.
fn match_drink_popularity(popularity: u8) -> f64 {
    match popularity {
        0..=1 => 0.5,
        2..=3 => 1.0,
        _ => 2.0,
    }
}

/// Verhältnis Mittelwert/Modus einer Lognormalverteilung: exp(1,5·σ²).
fn mode_to_mean_ratio() -> f64 {
    (1.5 * CONSUMPTION_SIGMA.powi(2)).exp()
}

/// Dämpfungsfaktor: (Referenzalkohol / Drinkalkohol)^Elastizität, begrenzt.
/// Alkoholfreie Drinks erhalten den Maximalwert.
fn strength_factor(alcohol_liters: f64) -> f64 {
    if alcohol_liters <= f64::EPSILON {
        return MAX_STRENGTH_FACTOR;
    }
    (REFERENCE_ALCOHOL_LITERS / alcohol_liters)
        .powf(ALCOHOL_ELASTICITY)
        .clamp(MIN_STRENGTH_FACTOR, MAX_STRENGTH_FACTOR)
}

/// Popularitätsgewichtetes Mittel der Dämpfungsfaktoren (≈ 1 bei Referenzsortiment).
fn average_strength_factor(demands: &[DrinkDemand]) -> f64 {
    let total_popularity: f64 = demands.iter().map(|d| d.popularity_weight).sum();
    let weighted: f64 = demands.iter().map(|d| d.weight()).sum();
    weighted / total_popularity
}

/// Grober Alkoholgehalt (Volumenanteil) bekannter Zutaten.
/// Besser langfristig: als Feld im Datenmodell führen.
fn alcohol_by_volume(ingredient: &str) -> f64 {
    const KNOWN: &[(&str, f64)] = &[
        ("vodka", 0.40), ("rum", 0.40), ("gin", 0.40), ("tequila", 0.38),
        ("whisky", 0.40), ("whiskey", 0.40), ("brandy", 0.38),
        ("likör", 0.20), ("liqueur", 0.20), ("campari", 0.25), ("aperol", 0.11),
        ("sekt", 0.11), ("prosecco", 0.11), ("champagner", 0.12),
        ("wein", 0.12), ("wine", 0.12), ("bier", 0.05), ("beer", 0.05),
    ];
    let name = ingredient.to_lowercase();
    KNOWN
        .iter()
        .find(|(keyword, _)| name.contains(keyword))
        .map_or(0.0, |&(_, abv)| abv)
}

/// Vereinheitlicht Zutatnamen, damit "Rum" und " rum" zusammengefasst werden.
fn normalize_ingredient(name: &str) -> String {
    name.trim().to_lowercase()
}