
import { Module } from "@medusajs/framework/utils"
import VintageModuleService from "./service"

export const VINTAGE_MODULE = "vintage"

export default Module(VINTAGE_MODULE, {
  service: VintageModuleService,
})
