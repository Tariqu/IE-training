FROM mcr.microsoft.com/dotnet/sdk:8.0
WORKDIR /src

COPY NuGet.config ./
COPY packages ./packages
COPY MyUmbracoApp.csproj ./
RUN dotnet restore

COPY . ./
RUN mkdir -p /src/umbraco/Data /src/umbraco/Logs /src/wwwroot/media

EXPOSE 8080
ENV ASPNETCORE_URLS=http://+:8080
ENV ASPNETCORE_ENVIRONMENT=Development
ENV DOTNET_USE_POLLING_FILE_WATCHER=1
ENTRYPOINT ["dotnet", "watch", "run", "--no-launch-profile"]