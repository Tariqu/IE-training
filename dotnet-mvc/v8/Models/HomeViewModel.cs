namespace MyMvcApp.Models;

// Model for the Home/Index page — practice by adding new properties here!
public class HomeViewModel
{
    public string Title { get; set; } = string.Empty;
    public string Message { get; set; } = string.Empty;
    public List<string> Items { get; set; } = new();
}

// Model for the error page
public class ErrorViewModel
{
    public string? RequestId { get; set; }
    public bool ShowRequestId => !string.IsNullOrEmpty(RequestId);
}
