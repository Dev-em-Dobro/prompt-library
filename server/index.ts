import { createServer } from "http";
import app from "./app";
import { setupVite, serveStatic } from "./vite";
import { log } from "./log";

(async () => {
  const server = createServer(app);

  if (process.env.NODE_ENV !== "production") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const port = parseInt(process.env.PORT || "5800", 10);
  server.listen(port, "0.0.0.0", () => {
    log(`serving on port ${port}`);
  });
})();
