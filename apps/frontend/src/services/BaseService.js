import apiClient from "./apiClient.js";
import { normalizeServiceError } from "./ServiceError.js";

export default class BaseService {
  constructor({ routes, client = apiClient }) {
    if (!routes?.collection) throw new Error("A collection route is required");
    this.routes = Object.freeze({ ...routes });
    this.client = client;
  }

  get(options = {}) {
    return this.request("get", options);
  }

  list(options = {}) {
    return this.get(options);
  }

  getById(id, options = {}) {
    return this.request("get", { ...options, id });
  }

  post(data = {}, options = {}) {
    return this.request("post", { ...options, data });
  }

  put(id, data = {}, options = {}) {
    return this.request("put", { ...options, id, data });
  }

  patch(id, data = {}, options = {}) {
    return this.request("patch", { ...options, id, data });
  }

  delete(id, options = {}) {
    return this.request("delete", { ...options, id });
  }

  async request(method, { route = "collection", id = null, data, params, config = {} } = {}) {
    try {
      const url = this.resolveRoute(route, id);
      const response = await this.client.request({ method, url, data, params, ...config });
      return response.data;
    } catch (error) {
      throw normalizeServiceError(error);
    }
  }

  resolveRoute(route, id = null) {
    const routeDefinition = this.routes[route];
    if (!routeDefinition) throw new Error(`Unknown service route: ${route}`);
    const path = typeof routeDefinition === "function" ? routeDefinition(id) : routeDefinition;
    return id && typeof routeDefinition === "string" ? `${path.replace(/\/$/, "")}/${id}` : path;
  }
}
