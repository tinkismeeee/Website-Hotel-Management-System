// file: routes/index.js
import siteController from "../controllers/siteController.js";

function route(app) {
  app.get("/", siteController.home);
  app.get("/about", siteController.about);
  app.get("/our-room", siteController.rooms);
  app.get("/gallery", siteController.gallery);
  app.get("/blog", siteController.blog);
  app.get("/contact-us", siteController.contact);
}

export default route;
