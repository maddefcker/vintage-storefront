
import { defineLink } from "@medusajs/framework/utils"
import ProductModule from "@medusajs/medusa/product"
import VintageModule from "../modules/vintage"

export default defineLink(
  ProductModule.linkable.product,
  VintageModule.linkable.vintageProduct
)
