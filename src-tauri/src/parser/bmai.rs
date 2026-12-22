use super::{BmaParser, BinReader, BinWriter};
use serde_json::{json, Value};

const MAGIC: &[u8; 4] = b"BMAI";
const VERSION: u16 = 1;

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

    fn encode_item(item: &Self::Item) -> Result<Vec<u8>, String> {
        let id = Self::extract_id(item)?;
        let name = item.get("name").and_then(Value::as_str).unwrap_or("");
        let category_id = item.get("categoryId").and_then(Value::as_str);
        let unit_type = item.get("unitType").and_then(Value::as_str).unwrap_or("flüssig");
        let abv = item.get("abv").and_then(Value::as_f64);
        let description = item.get("description").and_then(Value::as_str).unwrap_or("");
        let image = item.get("image").and_then(Value::as_str).unwrap_or("");

        let mut w = BinWriter::new(MAGIC, VERSION);
        w.write_str(&id);
        w.write_str(name);
        w.write_opt_str(category_id);
        w.write_str(unit_type);
        w.write_opt_f64(abv);
        w.write_str(description);
        w.write_str(image);
        Ok(w.finish_with_checksum())
    }

    fn decode_item(bytes: &[u8]) -> Result<Self::Item, String> {
        let mut r = BinReader::new(bytes, MAGIC)?;
        let id = r.read_str()?;
        let name = r.read_str()?;
        let category_id = r.read_opt_str()?;
        let unit_type = r.read_str()?;
        let abv = r.read_opt_f64()?;
        let description = r.read_str()?;
        let image = r.read_str()?;
        Ok(json!({
            "id": id,
            "name": name,
            "categoryId": category_id,
            "unitType": unit_type,
            "abv": abv,
            "description": description,
            "image": image
        }))
    }
}