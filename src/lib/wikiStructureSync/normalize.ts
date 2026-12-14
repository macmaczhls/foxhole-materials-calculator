/**
 * Re-export shared name-matching helpers from the vehicle sync module.
 * Structure and vehicle display names share quote / whitespace / alias rules.
 */
export {
  editDistance,
  findNearMisses,
  normalizeName,
  resolveAlias,
} from "../wikiVehicleSync/normalize";
