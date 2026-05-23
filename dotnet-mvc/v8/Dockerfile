# =============================================
# Dev-only: single stage with SDK (supports hot reload)
# =============================================
FROM mcr.microsoft.com/dotnet/sdk:8.0
WORKDIR /app/src

# Copy project and restore
COPY MyMvcApp.csproj ./
RUN dotnet restore MyMvcApp.csproj

# Copy everything else
COPY . ./

EXPOSE 8080

ENV ASPNETCORE_URLS=http://+:8080
ENV ASPNETCORE_ENVIRONMENT=Development
ENV DOTNET_USE_POLLING_FILE_WATCHER=1

# dotnet watch will auto-restart on any file change
ENTRYPOINT ["dotnet", "watch", "run", "--no-launch-profile"]