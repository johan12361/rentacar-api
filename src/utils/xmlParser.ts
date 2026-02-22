import { XMLParser } from 'fast-xml-parser'
import he from 'he'

export const xmlParser: XMLParser = new XMLParser({
  // asignar atributos a propiedades del mismo nivel
  ignoreAttributes: false,
  attributeNamePrefix: '',
  parseAttributeValue: true,

  // Limpieza y Formateo
  trimValues: true,
  parseTagValue: true,

  // Decodificación de caracteres (acentos, eñes, etc.)
  tagValueProcessor: (_: string, tagValue: unknown): string => he.decode(String(tagValue)),
  attributeValueProcessor: (_: string, attrValue: unknown): string => he.decode(String(attrValue))
})
