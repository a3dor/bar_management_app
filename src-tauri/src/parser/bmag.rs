use super::{BmaParser, BinReader, BinWriter};
use serde_json::{json, Value};

const MAGIC: &[u8; 4] = b"BMAG";
const VERSION: u16 = 1;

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

    fn encode_item(item: &Self::Item) -> Result<Vec<u8>, String> {
        let id = Self::extract_id(item)?;
        let name = item.get("name").and_then(Value::as_str).unwrap_or("");
        let capacity = item.get("capacity").and_then(Value::as_f64).unwrap_or(0.0);
        let capacity_ml = item.get("capacityMl").and_then(Value::as_f64);
        let capacity_oz = item.get("capacityOz").and_then(Value::as_f64);
        let description = item.get("description").and_then(Value::as_str).unwrap_or("");
        let image = item.get("image").and_then(Value::as_str).unwrap_or("");

        let mut w = BinWriter::new(MAGIC, VERSION);
        w.write_str(&id);
        w.write_str(name);
        w.write_f64(capacity);
        w.write_opt_f64(capacity_ml);
        w.write_opt_f64(capacity_oz);
        w.write_str(description);
        w.write_str(image);
        Ok(w.finish_with_checksum())
    }

    fn decode_item(bytes: &[u8]) -> Result<Self::Item, String> {
        let mut r = BinReader::new(bytes, MAGIC)?;
        let id = r.read_str()?;
        let name = r.read_str()?;
        let capacity = r.read_f64()?;
        let capacity_ml = r.read_opt_f64()?;
        let capacity_oz = r.read_opt_f64()?;
        let description = r.read_str()?;
        let image = r.read_str()?;
        Ok(json!({
            "id": id,
            "name": name,
            "capacity": capacity,
            "capacityMl": capacity_ml,
            "capacityOz": capacity_oz,
            "description": description,
            "image": image
        }))
    }
}