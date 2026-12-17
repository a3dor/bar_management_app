use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::error::Error;
use std::f64::consts::PI;
use std::fmt;

pub(crate) struct Calculator {
    pub bar_name: String,
    pub drinks: Vec<CalculatorDrink>,
    pub buffer: f32, // decimal percentage
    pub number_of_drinkers: u16, // number of people at the event that use the bar
    pub drink_amount: u8, // do a curve and set the peak to this value, defines the share of more and less frequent drinkers
    pub event_duration: u8,
}
impl Calculator {
    fn new(bar_name: String, drinks: Vec<CalculatorDrink>, buffer: f32, number_of_drinkers: u16, drink_amount: u8,  event_duration: u8) -> Self {
        Self {bar_name, drinks, buffer, number_of_drinkers, drink_amount, event_duration}
    }

    pub fn run(){}
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub(crate) struct CalculatorDrink {
    pub name: String,
    pub ingredients: Vec<(f64, String)>,
    pub popularity: u8, //popularity from 0-5
}
impl CalculatorDrink {
    fn new(name: String, ingredients: Vec<(f64, String)>, popularity: u8) -> Self {
        let popularity:u8 = if popularity > 5 {5} else {popularity};
        Self {name, ingredients, popularity}
    }
}

fn match_drink_popularity(popularity: u8) -> f64 {
    const POPULARITY_WEIGHTS: [f64; 6] = [
        0.60, // 0: very low
        0.80, // 1: low
        1.00, // 2: medium low
        1.25, // 3: medium high
        1.60, // 4: high
        2.00, // 5: very high
    ];

    POPULARITY_WEIGHTS[usize::from(popularity.min(5))]
}