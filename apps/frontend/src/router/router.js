import { createRouter, createWebHistory } from "vue-router";

const routeModules = import.meta.glob("../views/**/partials/routes.ts", {
  eager: true,
  import: "default"
});

const moduleRoutes = Object.values(routeModules).flatMap((routes) => routes);

export const routes = [
  { path: "/", redirect: "/dashboard" },
  ...moduleRoutes
];

export const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
