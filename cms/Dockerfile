FROM node:20

WORKDIR /app

RUN ["npm","install","-g","pnpm"]

COPY package.json .

RUN ["pnpm" , "install"]

COPY . .

ENV NEXT_PUBLIC_API_FOLDER="/api/v1"

ENV NEXT_PUBLIC_API_DOMAIN="https://api-almahdi.gharin.co"


ENV NEXT_PUBLIC_LAYOUT_DIRECTION="rtl"
ENV NEXT_PUBLIC_SITE_LANGUAGE="fa"

ENV NEXT_PUBLIC_API_DOMAIN="https://api-almahdi.gharin.co"
ENV NEXT_PUBLIC_API_FOLDER="/api/v1"

RUN ["pnpm" , "build"]

CMD ["pnpm" , "start"]