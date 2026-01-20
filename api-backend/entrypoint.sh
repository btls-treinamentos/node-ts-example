#!/bin/sh
# Verify that MySQL is healthy before applying the migrations and running the Django development server
#if [ "$DATABASE" = "mysql" ] ; then
    MYSQL_HOST=${MYSQL_HOST:-db}
    MYSQL_PORT=${MYSQL_PORT:-3306}
    echo "Waiting for MySQL at $MYSQL_HOST:$MYSQL_PORT..."
    while ! nc -z "$MYSQL_HOST" "$MYSQL_PORT"; do
      sleep 0.1
    done
    echo "MySQL started"
#fi
echo "Creating database if not exists..."
npx sequelize db:create
echo "Running database migrations..."
npx sequelize db:migrate
echo "Starting application..."
#python ./manage.py makemigrations && python ./manage.py migrate
#gunicorn --timeout 300 myProjectName.wsgi:application --bind 0.0.0.0:8000
exec "$@"