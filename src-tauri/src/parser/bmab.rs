use super::{BmaParser, BinReader, BinWriter};
use serde_json::{json, Value};

const MAGIC: &[u8; 4] = b"BMAB";
const VERSION: u16 = 1;

pub struct BmabParser;

impl BmaParser for BmabParser {
    type Item = Value;

    fn extension() -> &'static str {
        "bmab"
    }

    fn subdir() -> &'static str {
        "bars"
    }

    fn extract_id(item: &Self::Item) -> Result<String, String> {
        item.get("id")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(ToOwned::to_owned)
            .ok_or_else(|| "Bar benötigt eine gültige 'id' für .bmab".to_string())
    }

    fn encode_item(item: &Self::Item) -> Result<Vec<u8>, String> {
        let id = Self::extract_id(item)?;
        let name = item.get("name").and_then(Value::as_str).unwrap_or("");
        let icon = item.get("icon").and_then(Value::as_str).unwrap_or("Wine");

        let extract_refs = |primary: &str, fallback: &str| -> Vec<String> {
            item.get(primary)
                .or_else(|| item.get(fallback))
                .and_then(Value::as_array)
                .map(|arr| arr.iter().filter_map(Value::as_str).map(ToOwned::to_owned).collect())
                .unwrap_or_default()
        };

        let drink_refs = extract_refs("drinkRefs", "drinkIds");
        let ingredient_refs = extract_refs("ingredientRefs", "ingredientIds");
        let glass_refs = extract_refs("glassRefs", "glassIds");
        let equipment_refs = extract_refs("equipmentRefs", "equipmentIds");

        let mut w = BinWriter::new(MAGIC, VERSION);
        w.write_str(&id);
        w.write_str(name);
        w.write_str(icon);
        w.write_str_list(&drink_refs);
        w.write_str_list(&ingredient_refs);
        w.write_str_list(&glass_refs);
        w.write_str_list(&equipment_refs);
        Ok(w.finish_with_checksum())
    }

    fn decode_item(bytes: &[u8]) -> Result<Self::Item, String> {
        let mut r = BinReader::new(bytes, MAGIC)?;
        let id = r.read_str()?;
        let name = r.read_str()?;
        let icon = r.read_str()?;
        let drink_refs = r.read_str_list()?;
        let ingredient_refs = r.read_str_list()?;
        let glass_refs = r.read_str_list()?;
        let equipment_refs = r.read_str_list()?;
        Ok(json!({
            "id": id,
            "name": name,
            "icon": icon,
            "drinkIds": drink_refs,
            "drinkRefs": drink_refs,
            "ingredientIds": ingredient_refs,
            "ingredientRefs": ingredient_refs,
            "glassIds": glass_refs,
            "glassRefs": glass_refs,
            "equipmentIds": equipment_refs,
            "equipmentRefs": equipment_refs
        }))
    }
}