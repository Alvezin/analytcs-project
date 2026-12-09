import { Client } from "@elastic/elasticsearch";

/**
 * @param {{ node?: string, username?: string, password?: string }} [options]
 * @returns {Client}
 */
export function createElasticsearchClient({
  node = process.env.ELASTICSEARCH_URL ?? "http://localhost:9200",
  username = process.env.ELASTICSEARCH_USERNAME,
  password = process.env.ELASTICSEARCH_PASSWORD
} = {}) {
  const auth = username && password ? { username, password } : undefined;
  return new Client({ node, ...(auth ? { auth } : {}) });
}
