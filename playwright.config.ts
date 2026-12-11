import {defineConfig,devices} from "@playwright/test";
export default defineConfig({
  testDir:"./tests/e2e",workers:2,timeout:40000,
  use:{...devices["Desktop Chrome"],channel:"chrome",baseURL:"http://localhost:3100",trace:"retain-on-failure"},
  webServer:{command:"npm start",env:{PORT:"3100"},url:"http://localhost:3100",reuseExistingServer:true,timeout:20000},
});
