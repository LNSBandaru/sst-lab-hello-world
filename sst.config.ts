export default await (async () => {
  // ✅ dynamic import (no top-level imports allowed in SST v3)
  const { defineConfig, aws, Stack } = await import("sst");

  return defineConfig({
    app() {
      return {
        name: "sst-api-hello",
        region: "ap-southeast-1",
      };
    },

    async run() {
      const stack = new Stack("HelloStack");

      // 🔹 Lambda handler
      const fn = new aws.Function("HelloFunction", {
        handler: "src/functions/hello.handler",
        runtime: "nodejs22.x",
      });

      // 🔹 API Gateway HTTP API → /hello route → Lambda
      const api = new aws.ApiGatewayV2("HttpApi");
      api.route("GET /hello", fn);

      stack.addOutputs({
        ApiEndpoint: api.url,
      });
    },
  });
})();
