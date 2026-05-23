# Spring Boot Training App

Spring Boot is exposed at:

```text
http://localhost:8085
```

Useful endpoints:

```text
GET /        Landing page
GET /health
```

Run only this service:

```bash
docker-compose up -d springboot
```

The app source is mounted into the container from `java/spring-boot`.
Maven dependencies are cached in the `springboot_maven_repo` Docker volume.
