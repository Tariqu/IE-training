using Microsoft.AspNetCore.Mvc;
using MyMvcApp.Models;

namespace MyMvcApp.Controllers;

public class HomeController : Controller
{
    private readonly ILogger<HomeController> _logger;

    public HomeController(ILogger<HomeController> logger)
    {
        _logger = logger;
    }

    // GET: /Home/Index  (or just /)
    public IActionResult Index()
    {
        var model = new HomeViewModel
        {
            Title = "Welcome to My MVC App",
            Message = "Edit this view in Views/Home/Index.cshtml",
            Items = new List<string> { "Item One", "Item Two", "Item Three" }
        };

        return View(model);
    }

    // GET: /Home/About
    public IActionResult About()
    {
        ViewBag.Message = "This is the About page. Edit me!";
        return View();
    }

    // GET: /Home/Privacy
    public IActionResult Privacy()
    {
        return View();
    }

    // GET: /Home/Error
    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel
        {
            RequestId = HttpContext.TraceIdentifier
        });
    }
}
