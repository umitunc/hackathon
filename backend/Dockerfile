FROM php:8.4-fpm-alpine

RUN apk add --no-cache \
      bash \
      curl \
      fcgi \
      freetype \
      git \
      icu-libs \
      libjpeg-turbo \
      libpng \
      libzip \
      oniguruma \
      unzip \
    && apk add --no-cache --virtual .build-deps \
      $PHPIZE_DEPS \
      freetype-dev \
      icu-dev \
      libjpeg-turbo-dev \
      libpng-dev \
      libzip-dev \
      linux-headers \
      oniguruma-dev \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j"$(nproc)" \
      bcmath \
      exif \
      gd \
      intl \
      mbstring \
      opcache \
      pcntl \
      pdo_mysql \
      sockets \
      zip \
    && pecl install redis \
    && docker-php-ext-enable redis \
    && apk del .build-deps \
    && rm -rf /tmp/pear

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

COPY docker/php/php.ini /usr/local/etc/php/conf.d/99-hackathon.ini
COPY docker/php/zz-hackathon-fpm.conf /usr/local/etc/php-fpm.d/zz-hackathon.conf
COPY docker/php/reverb-entrypoint.sh /usr/local/bin/reverb-entrypoint.sh
COPY docker/php/queue-entrypoint.sh /usr/local/bin/queue-entrypoint.sh
COPY docker/php/standby-reverb.php /usr/local/share/hackathon/standby-reverb.php
COPY docker/php/standby-api.php /usr/local/share/hackathon/standby-api.php
COPY docker/php/queue-healthcheck.php /usr/local/share/hackathon/queue-healthcheck.php

RUN sed -i 's/\r$//' \
      /usr/local/etc/php/conf.d/99-hackathon.ini \
      /usr/local/etc/php-fpm.d/zz-hackathon.conf \
      /usr/local/bin/reverb-entrypoint.sh \
      /usr/local/bin/queue-entrypoint.sh \
      /usr/local/share/hackathon/standby-reverb.php \
      /usr/local/share/hackathon/standby-api.php \
      /usr/local/share/hackathon/queue-healthcheck.php \
    && chmod +x \
      /usr/local/bin/reverb-entrypoint.sh \
      /usr/local/bin/queue-entrypoint.sh \
    && php -r "\
      \$req=['pdo_mysql','mbstring','exif','pcntl','bcmath','gd','intl','zip','Zend OPcache','sockets','redis']; \
      foreach(\$req as \$ext){ if(!extension_loaded(\$ext)){ fwrite(STDERR,'Missing ext: '.\$ext.PHP_EOL); exit(1); } } \
      if(date_default_timezone_get()!=='UTC'){ fwrite(STDERR,'Timezone must be UTC'.PHP_EOL); exit(1); }"

WORKDIR /var/www/html

EXPOSE 9000

CMD ["php-fpm", "-F"]
