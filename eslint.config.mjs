import vue from "eslint-plugin-vue";

export default [
  ...vue.configs["flat/essential"],
  {
    files: ["src/**/*.vue"],
    rules: {
      "vue/multi-word-component-names": ["error", {
        ignores: ["Attendees", "Home", "Login", "Meetings", "Navigation", "Register"]
      }]
    }
  }
];
