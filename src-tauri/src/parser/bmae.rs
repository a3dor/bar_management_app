use super::BmaParser;
use serde_json::Value;

pub struct BmaeParser;

impl BmaParser for BmaeParser {
    type Item = Value;

    fn extension() -> &'static str {
        "bmae"
    }

    fn subdir() -> &'static str {
        "equipment"
    }

    fn extract_id(item: &Self::Item) -> Result<String, String> {
        item.get("id")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(ToOwned::to_owned)
            .ok_or_else(|| "Equipment benötigt eine gültige 'id' für .bmae".to_string())
    }
}