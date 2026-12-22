use super::{BmaParser, BinReader, BinWriter};
use serde_json::{json, Value};

const MAGIC: &[u8; 4] = b"BMAD";
const VERSION: u16 = 1;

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

    fn encode_item(item: &Self::Item) -> Result<Vec<u8>, String> {
        let id = Self::extract_id(item)?;
        let name = item.get("name").and_then(Value::as_str).unwrap_or("");
        let category_id = item.get("categoryId").and_then(Value::as_str);
        let glass_id = item.get("glassId").and_then(Value::as_str);
        let description = item.get("description").and_then(Value::as_str).unwrap_or("");
        let image = item.get("image").and_then(Value::as_str).unwrap_or("");
        let calculated_abv = item.get("calculatedAbv").and_then(Value::as_f64).unwrap_or(0.0);

        let tags: Vec<String> = item
            .get("tags")
            .and_then(Value::as_array)
            .map(|arr| arr.iter().filter_map(Value::as_str).map(ToOwned::to_owned).collect())
            .unwrap_or_default();

        let labels: Vec<String> = item
            .get("labels")
            .and_then(Value::as_array)
            .map(|arr| arr.iter().filter_map(Value::as_str).map(ToOwned::to_owned).collect())
            .unwrap_or_default();

        let refs = item
            .get("ingredientRefs")
            .and_then(Value::as_array)
            .or_else(|| item.get("ingredients").and_then(Value::as_array))
            .cloned()
            .unwrap_or_default();

        let steps = item
            .get("preparationSteps")
            .and_then(Value::as_array)
            .cloned()
            .unwrap_or_default();

        let mut w = BinWriter::new(MAGIC, VERSION);
        w.write_str(&id);
        w.write_str(name);
        w.write_opt_str(category_id);
        w.write_opt_str(glass_id);
        w.write_str(description);
        w.write_str(image);
        w.write_f64(calculated_abv);
        w.write_str_list(&tags);
        w.write_str_list(&labels);

        w.write_u32(refs.len() as u32);
        for r in &refs {
            let ing_id = r
                .get("ingredientId")
                .and_then(Value::as_str)
                .or_else(|| r.as_str())
                .unwrap_or("");
            let amount_str = match r.get("amount") {
                Some(Value::String(s)) => s.clone(),
                Some(Value::Number(n)) => n.to_string(),
                _ => "0".to_string(),
            };
            let unit = r.get("unit").and_then(Value::as_str).unwrap_or("ml");
            let amount_ml = r.get("amountMl").and_then(Value::as_f64);
            let amount_oz = r.get("amountOz").and_then(Value::as_f64);
            w.write_str(ing_id);
            w.write_str(&amount_str);
            w.write_str(unit);
            w.write_opt_f64(amount_ml);
            w.write_opt_f64(amount_oz);
        }

        w.write_u32(steps.len() as u32);
        for s in &steps {
            let step_id = s.get("id").and_then(Value::as_str).unwrap_or("");
            let step_type = s.get("type").and_then(Value::as_str).unwrap_or("");
            let cfg_ing_id = s
                .get("config")
                .and_then(|c| c.get("ingredientId"))
                .and_then(Value::as_str);
            w.write_str(step_id);
            w.write_str(step_type);
            w.write_opt_str(cfg_ing_id);
        }

        Ok(w.finish_with_checksum())
    }

    fn decode_item(bytes: &[u8]) -> Result<Self::Item, String> {
        let mut r = BinReader::new(bytes, MAGIC)?;
        let id = r.read_str()?;
        let name = r.read_str()?;
        let category_id = r.read_opt_str()?;
        let glass_id = r.read_opt_str()?;
        let description = r.read_str()?;
        let image = r.read_str()?;
        let calculated_abv = r.read_f64()?;
        let tags = r.read_str_list()?;
        let labels = r.read_str_list()?;

        let ref_count = r.read_u32()? as usize;
        let mut ingredient_refs = Vec::with_capacity(ref_count);
        for _ in 0..ref_count {
            let ing_id = r.read_str()?;
            let amount_raw = r.read_str()?;
            let unit = r.read_str()?;
            let amount_ml = r.read_opt_f64()?;
            let amount_oz = r.read_opt_f64()?;
            let amount_val: Value = amount_raw
                .parse::<f64>()
                .ok()
                .filter(|_| unit != "Stück" && !amount_raw.contains('/'))
                .and_then(|n| serde_json::Number::from_f64(n).map(Value::Number))
                .unwrap_or_else(|| Value::String(amount_raw));

            ingredient_refs.push(json!({
                "ingredientId": ing_id,
                "amount": amount_val,
                "unit": unit,
                "amountMl": amount_ml,
                "amountOz": amount_oz
            }));
        }

        let step_count = r.read_u32()? as usize;
        let mut steps = Vec::with_capacity(step_count);
        for _ in 0..step_count {
            let step_id = r.read_str()?;
            let step_type = r.read_str()?;
            let cfg_ing_id = r.read_opt_str()?.unwrap_or_default();
            steps.push(json!({
                "id": step_id,
                "type": step_type,
                "config": { "ingredientId": cfg_ing_id }
            }));
        }

        Ok(json!({
            "id": id,
            "name": name,
            "categoryId": category_id,
            "glassId": glass_id,
            "description": description,
            "image": image,
            "calculatedAbv": calculated_abv,
            "tags": tags,
            "labels": labels,
            "ingredients": ingredient_refs,
            "ingredientRefs": ingredient_refs,
            "preparationSteps": steps
        }))
    }
}