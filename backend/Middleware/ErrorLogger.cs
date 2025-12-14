
using System.Text;
using finalproject.Middleware.finalproject.Middleware;
using Microsoft.AspNetCore.Mvc;

public class ErrorLogger : IErrorLogger
{
    private readonly string _logFilePath;

    public ErrorLogger(IConfiguration configuration)
    {
        var defaultPath = Path.Combine(Directory.GetCurrentDirectory(), "ErrorLog", "ErrorLog.txt");
        _logFilePath = configuration["ErrorLogString:DefaultLogPath"] ?? defaultPath;

        // Ensure directory exists
        var directory = Path.GetDirectoryName(_logFilePath);
        if (!Directory.Exists(directory))
        {
            Directory.CreateDirectory(directory);
        }
    }

    public async Task LogAsync(string message)
    {
        try
        {
            var logMessage = $"{DateTime.Now:yyyy-MM-dd HH:mm:ss} | {message}{Environment.NewLine}";
            await File.AppendAllTextAsync(_logFilePath, logMessage);
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error writing to log file: {ex.Message}");
        }
    }

    public async Task LogProblemDetailsAsync(ProblemDetails details, HttpContext context)
    {
        try
        {
            var logMessage = new StringBuilder();
            logMessage.AppendLine("----- ERROR LOG -----");
            logMessage.AppendLine($"Timestamp: {DateTime.UtcNow}");
            logMessage.AppendLine($"Path: {context.Request.Path}");
            logMessage.AppendLine($"Method: {context.Request.Method}");
            logMessage.AppendLine($"Status: {details.Status}");
            logMessage.AppendLine($"Title: {details.Title}");
            logMessage.AppendLine($"Detail: {details.Detail}");
            logMessage.AppendLine($"Type: {details.Type}");
            logMessage.AppendLine("---------------------\n");

            await File.AppendAllTextAsync(_logFilePath, logMessage.ToString());
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error writing to log file: {ex.Message}");
        }
    }
}
