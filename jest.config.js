module.exports = {
  preset: "jest-expo",
  transformIgnorePatterns: [
    "node_modules/(?!.*(react-native|@react-native|expo|@expo|expo-router|@expo/vector-icons))",
  ],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
    "^react-native/Libraries/BatchedBridge/NativeModules$":
      "<rootDir>/jest/mocks/NativeModulesMock.js",
  },
  setupFilesAfterEnv: ["@testing-library/jest-native/extend-expect"],
  testPathIgnorePatterns: ["/node_modules/", "/dist/"],
  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"],
};
