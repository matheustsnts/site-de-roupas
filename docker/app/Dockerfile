FROM php:8.3-fpm-alpine

ARG UID
ARG GID

# Instala dependências do sistema (com nodejs e npm)
RUN apk add --no-cache     curl     libpng-dev     libxml2-dev     zip     unzip     git     supervisor     nginx     postgresql-dev     oniguruma-dev     libzip-dev     jpeg-dev     freetype-dev     libjpeg-turbo-dev     nodejs     npm

# Instala extensões do PHP (com pdo_pgsql)
RUN docker-php-ext-configure gd --with-freetype --with-jpeg
RUN docker-php-ext-install -j$(nproc) gd
RUN docker-php-ext-install pdo pdo_pgsql mbstring exif pcntl bcmath opcache zip

# Instala o Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Cria o usuário da aplicação
RUN addgroup -g $GID -S laravel &&     adduser -u $UID -S laravel -G laravel

USER laravel
WORKDIR /var/www

EXPOSE 9000
CMD ["php-fpm"]
