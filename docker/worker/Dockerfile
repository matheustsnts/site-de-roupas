FROM php:8.3-fpm-alpine

ARG UID
ARG GID

RUN apk add --no-cache     supervisor     postgresql-dev     libxml2-dev     oniguruma-dev     libzip-dev     zip     unzip

RUN docker-php-ext-install pdo pdo_pgsql mbstring pcntl bcmath opcache zip
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

RUN addgroup -g $GID -S laravel &&     adduser -u $UID -S laravel -G laravel
USER laravel
WORKDIR /var/www
