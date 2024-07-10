const { defineConfig } = require("@vue/cli-service");
module.exports = defineConfig({
  transpileDependencies: true,
  configureWebpack: {
    devServer: {
      proxy: {
        "/api": {
          target: `${process.env.VUE_APP_HOST}:${process.env.VUE_APP_PORT}`,
        },
      },
    },
  },
});
