use super::BmaParser;
use serde_json::Value;

pub struct BmagParser;

impl BmaParser for BmagParser {
    type Item = Value;

    fn extension() -> &'static str {
        "bmag"
    }

    fn subdir() -> &'static str {
        "glasses"
    }

    fn extract_id(item: &Self::Item) -> Result<String, String> {
        item.get("id")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(ToOwned::to_owned)
            .ok_or_else(|| "Glas benötigt eine gültige 'id' für .bmag".to_string())
    }
}