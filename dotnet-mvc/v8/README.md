# MyMvcApp — ASP.NET 8 MVC Starter

## Project Structure

```
/
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
└── MyMvcApp/
    ├── MyMvcApp.csproj
    ├── Program.cs                  ← app startup & middleware
    ├── appsettings.json            ← config (connection strings, etc.)
    ├── Controllers/
    │   └── HomeController.cs       ← add new controllers here
    ├── Models/
    │   └── HomeViewModel.cs        ← add new models here
    ├── Views/
    │   ├── _ViewImports.cshtml     ← global using/taghelpers
    │   ├── _ViewStart.cshtml       ← sets default layout
    │   ├── Home/
    │   │   ├── Index.cshtml        ← home page view
    │   │   ├── About.cshtml
    │   │   └── Privacy.cshtml
    │   └── Shared/
    │       ├── _Layout.cshtml      ← main HTML shell / navbar
    │       └── Error.cshtml
    └── wwwroot/
        ├── css/site.css            ← edit styles here
        └── js/site.js              ← edit scripts here
```

---

## Quick Start

### Run with Docker Compose (recommended)
```bash
docker-compose up --build
```
Open: http://localhost:5000

### Stop
```bash
docker-compose down
```

### Rebuild after C# changes
```bash
docker-compose up --build
```

### Run locally without Docker (requires .NET 8 SDK)
```bash
cd MyMvcApp
dotnet run
```
Open: http://localhost:5000

---

## Practice Exercises

### 1. Add a new page
1. Create `Controllers/ProductsController.cs` with an `Index` action
2. Create `Views/Products/Index.cshtml`
3. Add a nav link in `Views/Shared/_Layout.cshtml`

### 2. Pass data with a ViewModel
1. Add a property to `HomeViewModel` in `Models/HomeViewModel.cs`
2. Set it in `HomeController.cs`
3. Display it in `Views/Home/Index.cshtml`

### 3. Add a form (POST action)
1. Add a new model with form fields
2. Add `[HttpGet]` and `[HttpPost]` actions in a controller
3. Create a view with `<form asp-action="..." method="post">`

### 4. Style changes
Edit `wwwroot/css/site.css` — static files are volume-mounted so changes
are visible after a browser refresh (no rebuild needed).

### 5. Enable the SQL Server database
Uncomment the `db` service in `docker-compose.yml`, then add
Entity Framework Core to the project:
```bash
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Tools
```
