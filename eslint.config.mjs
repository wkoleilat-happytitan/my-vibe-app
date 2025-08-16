import { dirname } from "path"
import { fileURLToPath } from "url"
import { FlatCompat } from "@eslint/eslintrc"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    rules: {
      // Prefer const assertions
      "prefer-const": "error",

      // Consistent return statements
      "consistent-return": "warn",

      // No unused variables (already covered by TypeScript, but good to have)
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_" },
      ],

      // Prefer === over ==
      eqeqeq: ["error", "always"],

      // No console.log in production
      "no-console": process.env.NODE_ENV === "production" ? "error" : "warn",

      // Import organization
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
          ],
          "newlines-between": "never",
        },
      ],

      // React specific rules
      "react/jsx-boolean-value": ["error", "never"],
      "react/self-closing-comp": "error",

      // Accessibility rules
      "jsx-a11y/alt-text": "error",
      "jsx-a11y/aria-props": "error",
    },
  },
]

export default eslintConfig
