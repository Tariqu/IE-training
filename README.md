# IE Training Docker Stack

A local Docker Compose training workspace for multiple web platforms and CMS stacks:

- React + Vite
- ASP.NET Core MVC
- Spring Boot
- WordPress
- Drupal
- Umbraco
- Magento
- MySQL
- OpenSearch

This project is intended for local development, onboarding, integration testing, and CMS/plugin training. The passwords in this README are intentionally simple and must not be used in production.

## Requirements

Install these before running the stack:

- Git
- Docker Desktop
- Docker Compose
- At least 8 GB RAM available to Docker is recommended
- Magento needs the most memory; 10 GB or more is better if you run everything together

## Download

Clone the repository:

```bash
git clone <your-github-repo-url>
cd ie-training
```

If you downloaded a ZIP from GitHub, extract it and open a terminal in the extracted `ie-training` folder.

## Quick Start

Start all services:

```bash
docker-compose up -d --build
```

Check running containers:

```bash
docker-compose ps
```

Stop all services:

```bash
docker-compose down
```

Stop all services and remove local Docker volumes:

```bash
docker-compose down -v
```

Use `down -v` only when you want to reset CMS installs and databases.

## Shared Database Credentials

MySQL runs as the shared database server.

```text
Host from your computer: localhost
Host from another container: mysql
Port: 3306
Root user: root
Root password: autopilot_root
Application user: autopilot
Application password: autopilot_pass
```

Databases created by `scripts/mysql-init.sql`:

```text
wordpress_db
drupal
drupal_db
umbraco_db
magento_db
autopilot_shared
```

The MySQL init script only runs automatically when the `mysql_data` volume is created for the first time. If you add a database later, either run the SQL manually or reset volumes with `docker-compose down -v`.

## Service URLs

| Service | Public URL | Admin URL | Username | Password | Notes |
| --- | --- | --- | --- | --- | --- |
| React + Vite | http://localhost:3000 | N/A | N/A | N/A | Frontend training app |
| ASP.NET Core MVC | http://localhost:5000 | N/A | N/A | N/A | .NET MVC training app |
| Spring Boot | http://localhost:8085 | N/A | N/A | N/A | Java landing page and API |
| WordPress | http://localhost:8081 | http://localhost:8081/wp-admin | `admin` | `autopilot_pass` | Create this admin during first install |
| Drupal | http://localhost:8084 | http://localhost:8084/user/login | `admin` | `autopilot_pass` | Create this admin during first install |
| Umbraco | http://localhost:8082 | http://localhost:8082/umbraco | `admin@example.com` | `autopilot_pass` | Create this admin during first install if prompted |
| Magento | http://localhost:8083 | http://localhost:8083/admin_virm9ok | `admin` | `autopilot_pass` | Use these for local setup if creating a fresh admin |
| OpenSearch | http://localhost:9200 | N/A | N/A | N/A | Security plugin is disabled |
| MySQL | localhost:3306 | N/A | `autopilot` | `autopilot_pass` | Use root only for database administration |

## Service Setup Details

### React + Vite

Location:

```text
react/vite
```

Start only React:

```bash
docker-compose up -d reactapp
```

Open:

```text
http://localhost:3000
```

Local source is mounted into the container:

```text
react/vite -> /app
```

Dependencies are cached in the `react_node_modules` Docker volume.

### ASP.NET Core MVC

Location:

```text
dotnet-mvc/v8
```

Start only ASP.NET MVC:

```bash
docker-compose up -d webapp
```

Open:

```text
http://localhost:5000
```

Local source is mounted into the container:

```text
dotnet-mvc/v8 -> /app/src
```

The container uses `dotnet watch`, so many code changes are picked up automatically.

### Spring Boot

Location:

```text
java/spring-boot
```

Start only Spring Boot:

```bash
docker-compose up -d springboot
```

Open:

```text
http://localhost:8085
```

Useful endpoints:

```text
GET /        Landing page
GET /health  JSON health check
```

Local source is mounted into the container:

```text
java/spring-boot -> /app
```

Maven dependencies are cached in the `springboot_maven_repo` Docker volume.

### WordPress

Location:

```text
wordpress
```

Start WordPress with MySQL:

```bash
docker-compose up -d mysql wordpress
```

Open:

```text
Site:  http://localhost:8081
Admin: http://localhost:8081/wp-admin
```

Database settings are already passed through environment variables:

```text
Database host: mysql
Database name: wordpress_db
Database user: autopilot
Database password: autopilot_pass
```

During first install, use this local admin account:

```text
Username: admin
Password: autopilot_pass
Email: admin@example.com
```

Editable local folders:

```text
wordpress/themes  -> /var/www/html/wp-content/themes
wordpress/plugins -> /var/www/html/wp-content/plugins
```

### Drupal

Location:

```text
drupal
```

Start Drupal with MySQL:

```bash
docker-compose up -d mysql drupal
```

Open:

```text
Site:  http://localhost:8084
Admin: http://localhost:8084/user/login
```

Use these database settings in the Drupal installer:

```text
Database type: MySQL, MariaDB, Percona Server, or equivalent
Database name: drupal
Database username: autopilot
Database password: autopilot_pass
Database host: mysql
Database port: 3306
```

During first install, use this local admin account:

```text
Username: admin
Password: autopilot_pass
Email: admin@example.com
```

Editable local folders:

```text
drupal/modules  -> /var/www/html/modules
drupal/themes   -> /var/www/html/themes
drupal/profiles -> /var/www/html/profiles
```

Drupal site files are persisted in the `drupal_sites` Docker volume.

### Umbraco

Location:

```text
umbraco/v14
```

Start only Umbraco:

```bash
docker-compose up -d umbraco
```

Open:

```text
Site:  http://localhost:8082
Admin: http://localhost:8082/umbraco
```

This stack uses SQLite by default:

```text
umbraco/data/Umbraco.sqlite.db
```

During first install, use this local admin account:

```text
Email: admin@example.com
Password: autopilot_pass
```

Mounted folders:

```text
umbraco/v14  -> /src
umbraco/data -> /src/umbraco/Data
```

Media and logs are persisted in Docker volumes:

```text
umbraco_media
umbraco_logs
```

### Magento

Location:

```text
magento/v2
```

Start Magento with MySQL and OpenSearch:

```bash
docker-compose up -d mysql opensearch magento
```

Open:

```text
Site:  http://localhost:8083
Admin: http://localhost:8083/admin_virm9ok
```

Database settings:

```text
Database host: mysql
Database name: magento_db
Database user: autopilot
Database password: autopilot_pass
```

Recommended local admin account:

```text
Username: admin
Password: autopilot_pass
Email: admin@example.com
```

Magento requires Composer authentication for a fresh dependency install. Do not commit real Magento Marketplace keys.

Use the sample file if present:

```bash
cp magento/v2/auth.json.sample magento/v2/auth.json
```

Then put your own Magento public/private keys in `magento/v2/auth.json`.

Common Magento commands:

```bash
docker-compose exec -T magento php bin/magento --version
docker-compose exec -T magento php bin/magento cache:flush
docker-compose exec -T magento php bin/magento setup:db:status
```

### OpenSearch

Start only OpenSearch:

```bash
docker-compose up -d opensearch
```

Open:

```text
http://localhost:9200
```

Security is disabled for local development:

```text
DISABLE_SECURITY_PLUGIN=true
```

### MySQL

Start only MySQL:

```bash
docker-compose up -d mysql
```

Connect from your host machine:

```bash
mysql -h 127.0.0.1 -P 3306 -uautopilot -pautopilot_pass
```

Run SQL inside the container:

```bash
docker-compose exec -T mysql mysql -uautopilot -pautopilot_pass
```

## Useful Docker Commands

Build one service:

```bash
docker-compose build springboot
```

Start one service:

```bash
docker-compose up -d springboot
```

View logs:

```bash
docker-compose logs --tail=100 springboot
```

Restart a service:

```bash
docker-compose restart springboot
```

Open a shell in a container:

```bash
docker-compose exec springboot bash
```

## GitHub Publishing Notes

Before pushing publicly, check that generated files and secrets are not committed.

This repository includes a `.gitignore` for common local artifacts:

- dependency folders such as `node_modules` and `vendor`
- build folders such as `bin`, `obj`, `target`, and `dist`
- runtime CMS data such as Umbraco SQLite files
- Magento `auth.json`

Recommended first push:

```bash
git init
git add .
git commit -m "Initial training stack"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

If files were already tracked before `.gitignore` was added, remove them from the Git index without deleting local files:

```bash
git rm -r --cached react/vite/node_modules
git rm -r --cached magento/v2/vendor
git rm --cached magento/v2/auth.json
git commit -m "Ignore generated and secret files"
```

## Troubleshooting

### Drupal cannot connect to the database

Use database name `drupal`, not `drupal_db`, unless you intentionally selected the compatibility database.

```text
Database name: drupal
Username: autopilot
Password: autopilot_pass
Host: mysql
Port: 3306
```

### MySQL database changes do not appear

The init script only runs when the MySQL volume is first created. To reset everything:

```bash
docker-compose down -v
docker-compose up -d --build
```

### Magento is slow or fails during setup

Increase Docker Desktop memory and make sure OpenSearch is running:

```bash
docker-compose up -d opensearch mysql magento
```

### Port already in use

Edit the left side of the port mapping in `docker-compose.yml`.

Example:

```yaml
ports:
  - "8095:8080"
```

Then open `http://localhost:8095`.
