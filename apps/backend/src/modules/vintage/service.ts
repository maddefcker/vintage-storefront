
import { MedusaService } from "@medusajs/framework/utils"
import VintageProduct from "./models/vintage-product"

class VintageModuleService extends MedusaService({
  VintageProduct,
}) {}

export default VintageModuleService
