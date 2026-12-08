
import { model } from "@medusajs/framework/utils"

const VintageProduct = model.define("vintage_product", {
  id: model.id().primaryKey(),

  designer: model.text().nullable(),
  period: model.text().nullable(),
  material: model.text().nullable(),
  condition: model.text().nullable(),
  condition_description: model.text().nullable(),
  style: model.text().nullable(),
  origin: model.text().nullable(),
  dimensions: model.text().nullable(),
})

export default VintageProduct
