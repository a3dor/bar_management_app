use super::BmaParser;
use serde_json::Value;

pub struct BmadParser;

impl BmaParser for BmadParser {
    type Item = Value;

    fn extension() -> &'static str {
        "bmad"
    }

    fn subdir() -> &'static str {
        "drinks"
    }

    fn extract_id(item: &Self::Item) -> Result<String, String> {
        item.get("id")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(ToOwned::to_owned)
            .ok_or_else(|| "Drink benötigt eine gültige 'id' für .bmad".to_string())
    }
}