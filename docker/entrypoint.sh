#!/bin/sh
set -e

mkdir -p database/data
if [ ! -f database/data/database.sqlite ]; then
    touch database/data/database.sqlite
fi

php artisan migrate --force
php artisan storage:link || true

exec "$@"
