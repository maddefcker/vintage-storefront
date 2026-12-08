
import type {
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"

import {
  ContainerRegistrationKeys,
  Modules,
} from "@medusajs/framework/utils"

import {
  VINTAGE_MODULE,
} from "../../../../../modules/vintage"

import vintageProductLink from "../../../../../links/product-vintage"

type VintageInput = {
  designer?: string | null
  period?: string | null
  material?: string | null
  condition?: string | null
  condition_description?: string | null
  style?: string | null
  origin?: string | null
  dimensions?: string | null
}

const allowedFields = [
  "designer",
  "period",
  "material",
  "condition",
  "condition_description",
  "style",
  "origin",
  "dimensions",
] as const

// GET /admin/products/:id/vintage
export const GET = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const productId = req.params.id

  const query = req.scope.resolve(
    ContainerRegistrationKeys.QUERY
  )

  const { data } = await query.graph({
    entity: vintageProductLink.entryPoint,
    fields: [
      "product_id",
      "vintage_product.*",
    ],
    filters: {
      product_id: productId,
    },
  })

  if (!data.length) {
    return res.status(404).json({
      message: "No vintage information found for this product.",
    })
  }

  return res.json({
    vintage: data[0].vintage_product,
  })
}

// POST /admin/products/:id/vintage
export const POST = async (
  req: MedusaRequest,
  res: MedusaResponse
) => {
  const productId = req.params.id
  const body = req.body as VintageInput

  // Keep only the fields we explicitly allow.
  const input = Object.fromEntries(
    allowedFields
      .filter((field) => body[field] !== undefined)
      .map((field) => [field, body[field]])
  )

  if (!Object.keys(input).length) {
    return res.status(400).json({
      message: "At least one vintage field must be provided.",
    })
  }

  // Verify that the product exists.
  const productService = req.scope.resolve(
    Modules.PRODUCT
  )

  try {
    await productService.retrieveProduct(productId)
  } catch {
    return res.status(404).json({
      message: "Product not found.",
    })
  }

  const query = req.scope.resolve(
    ContainerRegistrationKeys.QUERY
  )

  // Prevent multiple vintage records for the same product.
  const { data: existing } = await query.graph({
    entity: vintageProductLink.entryPoint,
    fields: ["product_id"],
    filters: {
      product_id: productId,
    },
  })

  if (existing.length) {
    return res.status(409).json({
      message: "Vintage information already exists for this product.",
    })
  }

  const vintageService = req.scope.resolve(
    VINTAGE_MODULE
  )

  const vintage = await vintageService.createVintageProducts(
    input
  )

  const link = req.scope.resolve(
    ContainerRegistrationKeys.LINK
  )

  await link.create({
    [Modules.PRODUCT]: {
      product_id: productId,
    },
    [VINTAGE_MODULE]: {
      vintage_product_id: vintage.id,
    },
  })

  return res.status(201).json({
    vintage,
  })
}
