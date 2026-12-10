import type { KnipConfig } from "knip";

const config: KnipConfig = {
  workspaces: {
    ".": {
      entry: ["scripts/*.mjs"],
    },
    "apps/web": {
      entry: ["open-next.config.ts"],
    },
  },
};

export default config;
