/**
 * @param {{ search: Function, helpers?: Object }} client
 * @param {{ index?: string }} [options]
 */
export function createShipmentRepository(
  client,
  { index = process.env.ELASTICSEARCH_INDEX ?? "shipments" } = {}
) {
  return {
    async search(query) {
      const response = await client.search({ index, ...query });
      return response;
    },

    async bulkInsert(shipments) {
      const operations = shipments.flatMap((shipment) => [
        { index: { _index: index, _id: shipment.shipment_id } },
        shipment
      ]);

      const response = await client.bulk({ operations, refresh: true });
      if (response.errors) {
        const failedItems = response.items?.filter((item) => item.index?.error) ?? [];
        throw new Error(`Bulk insert failed for ${failedItems.length} shipments`);
      }

      return { inserted: shipments.length };
    }
  };
}
