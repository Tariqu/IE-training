FROM php:8.2-apache

# Install system dependencies and PHP extensions in a single layer
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libfreetype6-dev \
    libjpeg62-turbo-dev \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    libxslt-dev \
    libzip-dev \
    libicu-dev \
    libssl-dev \
    libsodium-dev \
    zip \
    unzip \
    nodejs \
    npm \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install \
        pdo_mysql \
        mbstring \
        exif \
        pcntl \
        bcmath \
        gd \
        zip \
        intl \
        ftp \
        soap \
        xsl \
        sockets \
        sodium \
        opcache \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# PHP config tuning for Magento
RUN echo "memory_limit=2G" > /usr/local/etc/php/conf.d/magento.ini \
    && echo "max_execution_time=1800" >> /usr/local/etc/php/conf.d/magento.ini \
    && echo "zlib.output_compression=On" >> /usr/local/etc/php/conf.d/magento.ini

# Enable Apache mod_rewrite (required by Magento)
RUN a2enmod rewrite

# Install Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Set working directory
WORKDIR /var/www/html

# Copy composer files
COPY composer.json composer.lock* ./

# Note: Composer install is not run here because Magento requires authentication keys.
# Run inside the container after providing auth.json:
#   composer install
#   or: composer install --ignore-platform-reqs

# Copy application code
COPY . .

# Set permissions
RUN chown -R www-data:www-data /var/www/html \
    && chmod -R 755 /var/www/html \
    && find /var/www/html -type f -exec chmod 644 {} \; \
    && find /var/www/html -type d -exec chmod 755 {} \;

# Expose port
EXPOSE 80

# Start Apache
CMD ["apache2-foreground"]
