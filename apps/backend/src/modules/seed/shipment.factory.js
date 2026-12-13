const CARRIERS = ["Maersk Line", "CMA CGM", "DHL Aviation", "LATAM Cargo", "FedEx", "DB Schenker"];
const MODALS = ["maritime", "air", "road"];
const STATUSES = ["on-time", "delayed", "in-transit", "critical", "cancelled", "delivered"];
const CARGO_CATEGORIES = ["electronics", "automotive", "pharmaceuticals", "food", "textiles"];
const DISTRIBUTION_CENTERS = ["CD Cajamar (SP)", "CD Curitiba (PR)", "CD Betim (MG)", "CD Recife (PE)"];
const COUNTRIES = [
  { code: "BR", lat: -14.235, lng: -51.925 },
  { code: "DE", lat: 51.165, lng: 10.451 },
  { code: "US", lat: 37.091, lng: -95.713 },
  { code: "CN", lat: 35.861, lng: 104.195 },
  { code: "NL", lat: 52.132, lng: 5.291 },
  { code: "MX", lat: 23.635, lng: -102.552 }
];

/**
 * Creates a deterministic shipment factory from a pseudo-random function.
 *
 * @param {() => number} random
 * @param {Date} [startDate]
 */
export function createShipmentFactory(random, startDate = new Date("2026-01-01T00:00:00Z")) {
  return {
    create(index) {
      const origin = pick(COUNTRIES, random);
      let destination = pick(COUNTRIES, random);
      if (destination.code === origin.code) destination = COUNTRIES[(COUNTRIES.indexOf(destination) + 1) % COUNTRIES.length];

      const modal = pick(MODALS, random);
      const estimatedDays = estimatedTransitDays(modal, random);
      const status = pick(STATUSES, random);
      const delay = status === "delayed" || status === "critical" ? integer(random, 1, 12) : integer(random, 0, 2);
      const delayHours = status === "delayed" || status === "critical" ? integer(random, 2, 12) : integer(random, 0, 1);
      const distanceKm = integer(random, 80, 4200);
      const freightCostUsd = Number((integer(random, 800, 25000) + random()).toFixed(2));
      const createdAt = new Date(startDate.getTime() + integer(random, 0, 364) * 86400000);

      return {
        shipment_id: `SHP-2026-${String(index + 1).padStart(5, "0")}`,
        carrier: pick(CARRIERS, random),
        modal,
        status,
        origin_country: origin.code,
        destination_country: destination.code,
        cargo_category: pick(CARGO_CATEGORIES, random),
        distribution_center: pick(DISTRIBUTION_CENTERS, random),
        weight_kg: integer(random, 200, 25000),
        freight_cost_usd: freightCostUsd,
        freight_cost_brl: Number((freightCostUsd * 5.1).toFixed(2)),
        distance_km: distanceKm,
        delay_hours: delayHours,
        estimated_days: estimatedDays,
        actual_days: estimatedDays + delay,
        created_at: createdAt.toISOString(),
        origin_lat: origin.lat,
        origin_lng: origin.lng,
        destination_lat: destination.lat,
        destination_lng: destination.lng
      };
    }
  };
}

/** @param {number} seed */
export function createSeededRandom(seed = 2026) {
  let value = seed >>> 0;
  return () => {
    value = (1664525 * value + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

/** @param {Array<unknown>} values @param {() => number} random */
function pick(values, random) {
  return values[Math.floor(random() * values.length)];
}

/** @param {() => number} random @param {number} min @param {number} max */
function integer(random, min, max) {
  return Math.floor(random() * (max - min + 1)) + min;
}

/** @param {string} modal @param {() => number} random */
function estimatedTransitDays(modal, random) {
  const ranges = {
    maritime: [15, 40],
    air: [2, 8],
    road: [1, 12]
  };
  const [min, max] = ranges[modal];
  return integer(random, min, max);
}
