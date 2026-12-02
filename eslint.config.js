import js from "@eslint/js";
import globals from "globals";

export default [
    js.configs.recommended,
    {
        languageOptions: {
        globals: {
            ...globals.browser,
            ...globals.node,
        },
        },
        rules: {
            "no-var": "error",
            "prefer-const": "error",
            "eqeqeq": ["error", "always"],
            "semi": ["error", "always"],
            "prefer-template": "error",
            "no-useless-concat": "error",
            "template-curly-spacing": ["error", "never"],
        },
    },
];