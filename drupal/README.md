# Drupal Training App

Drupal is exposed at:

```text
http://localhost:8084
```

Use these database settings in the Drupal installer:

```text
Database type: MySQL, MariaDB, Percona Server, or equivalent
Database name: drupal
Database username: autopilot
Database password: autopilot_pass
Host: mysql
Port: 3306
```

Local training folders are mounted into the container:

```text
drupal/modules  -> /var/www/html/modules
drupal/themes   -> /var/www/html/themes
drupal/profiles -> /var/www/html/profiles
```
