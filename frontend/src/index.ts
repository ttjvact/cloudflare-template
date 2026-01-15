import { createApp } from "vue";
import Main from "./Main.vue";
//import router from './router.js'

const app = createApp(Main);
app
  // .use(router)
  .mount("#app");
