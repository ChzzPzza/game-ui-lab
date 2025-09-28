module.exports = {
  source: ["tokens/tokens.raw.json"],
  platforms: {
    css: {
      transformGroup: "css",
      buildPath: "tokens/build/",
      files: [{ destination: "tokens.css", format: "css/variables" }]
    },
    js: {
      transformGroup: "js",
      buildPath: "tokens/build/",
      files: [{ destination: "tokens.js", format: "javascript/es6" }]
    }
  }
};
