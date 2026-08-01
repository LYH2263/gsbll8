# Use Maven image to build the application
FROM maven:3.9-eclipse-temurin-17 AS build
ENV LANG C.UTF-8
WORKDIR /app
COPY pom.xml .
COPY settings.xml .
COPY src ./src
# Build the application, skipping tests to save time
RUN mvn -s settings.xml clean package -DskipTests

# Use JRE image for runtime
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8748
ENTRYPOINT ["java", "-jar", "app.jar"]
