use super::BmaParser;
use serde_json::Value;

pub struct BmaiParser;

impl BmaParser for BmaiParser {
    type Item = Value;

    fn extension() -> &'static str {
        "bmai"
    }

    fn subdir() -> &'static str {
        "ingredients"
    }

    fn extract_id(item: &Self::Item) -> Result<String, String> {
        item.get("id")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(ToOwned::to_owned)
            .ok_or_else(|| "Zutat benötigt eine gültige 'id' für .bmai".to_string())
    }
}