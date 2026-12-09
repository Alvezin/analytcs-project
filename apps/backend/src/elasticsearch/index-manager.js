import shipmentsMapping from "../../../../infra/elasticsearch/shipments.mapping.json" with { type: "json" };

/**
 * @param {{ indices: Object }} client
 * @param {{ index?: string }} [options]
 */
export function createIndexManager(client, { index = process.env.ELASTICSEARCH_INDEX ?? "shipments" } = {}) {
  return {
    async ensureShipmentsIndex() {
      const exists = await client.indices.exists({ index });
      if (!exists) {
        await client.indices.create({ index, ...shipmentsMapping });
        return { created: true, index };
      }

      return { created: false, index };
    },

    async deleteShipmentsIndex() {
      const exists = await client.indices.exists({ index });
      if (exists) await client.indices.delete({ index });
    }
  };
}
