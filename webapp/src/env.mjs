import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
    server: {

    },

    client: {
        NEXT_PUBLIC_API_DOMAIN: z.string(),
        NEXT_PUBLIC_API_FOLDER: z.string(),
    },

    runtimeEnv: {
        NEXT_PUBLIC_API_DOMAIN: process.env.NEXT_PUBLIC_API_DOMAIN,
        NEXT_PUBLIC_API_FOLDER: process.env.NEXT_PUBLIC_API_FOLDER,
    }

});