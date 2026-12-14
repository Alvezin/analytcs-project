import { createApp } from "vue";
import App from "./App.vue";
import { i18n } from "./translation/index.js";
import { i18nService } from "./services/i18nService.js";
import router from "./router/router.js";
import "./styles/tokens.css";
import "./styles/base.css";

const app = createApp(App);

app.use(i18n);
app.use(i18nService);
app.use(router);
app.mount("#app");
