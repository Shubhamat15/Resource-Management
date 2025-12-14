namespace finalproject.Middleware
{
    using Microsoft.AspNetCore.Mvc;

    namespace finalproject.Middleware
    {
        public interface IErrorLogger
        {
            Task LogAsync(string message);
            Task LogProblemDetailsAsync(ProblemDetails details, HttpContext context);


        }
    }
}
