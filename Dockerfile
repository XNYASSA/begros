# syntax=docker/dockerfile:1

# ---------- Stage 1: dépendances PHP (Composer) ----------
FROM composer:2 AS vendor
WORKDIR /app
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-scripts --no-autoloader --ignore-platform-reqs
COPY . .
RUN composer dump-autoload --optimize --no-dev

# ---------- Stage 2: build des assets front (Vite + React) ----------
FROM node:20-alpine AS assets
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# ---------- Stage 3: runtime PHP-FPM ("app") ----------
FROM php:8.3-fpm-alpine AS app

RUN apk add --no-cache icu-libs libzip sqlite-libs oniguruma \
    && apk add --no-cache --virtual .build-deps icu-dev oniguruma-dev libzip-dev sqlite-dev \
    && docker-php-ext-install bcmath mbstring intl pdo_sqlite zip opcache \
    && apk del .build-deps

WORKDIR /var/www/html

COPY --from=vendor /app /var/www/html
COPY --from=assets /app/public/build /var/www/html/public/build

RUN mkdir -p storage/framework/cache storage/framework/sessions storage/framework/views storage/logs database/data \
    && chown -R www-data:www-data storage bootstrap/cache database public \
    && chmod -R 775 storage bootstrap/cache database public

COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

USER www-data
EXPOSE 9000
ENTRYPOINT ["entrypoint.sh"]
CMD ["php-fpm"]

# ---------- Stage 4: serveur web ("web") ----------
FROM nginx:alpine AS web
COPY --from=app /var/www/html/public /var/www/html/public
COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
