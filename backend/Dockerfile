FROM php:8.2-fpm

# Set working directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    git \
    curl \
    libpng-dev \
    libonig-dev \
    libxml2-dev \
    zip \
    unzip \
    libzip-dev \
    libpq-dev \
    libicu-dev \
    sudo \
    && docker-php-ext-configure intl \
    && docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd zip intl \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Install Redis extension
RUN pecl install redis && docker-php-ext-enable redis

# Get latest Composer
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# Copy existing application directory
COPY . /app

# Create system user with proper shell
RUN useradd -m -s /bin/bash -u 1000 -G www-data laravel && \
    echo "laravel ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers

# Configure bash prompt for laravel user
RUN echo 'export PS1="\[\033[01;32m\]\u@\h\[\033[00m\]:\[\033[01;34m\]\w\[\033[00m\]\$ "' >> /home/laravel/.bashrc && \
    echo 'alias ll="ls -lah"' >> /home/laravel/.bashrc && \
    echo 'alias art="php artisan"' >> /home/laravel/.bashrc && \
    echo 'cd /app' >> /home/laravel/.bashrc

# Set permissions
RUN chown -R laravel:www-data /app && \
    chmod -R 775 /app/storage /app/bootstrap/cache || true && \
    chown -R laravel:laravel /home/laravel

# Switch to user
USER laravel

# Expose port 8000 for PHP artisan serve
EXPOSE 8000
