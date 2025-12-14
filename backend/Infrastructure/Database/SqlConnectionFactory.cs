//using finalproject.Infrastructure.Database;
using Microsoft.Data.SqlClient;
namespace finalproject.Infrastructure.Database
{
    public class SqlConnectionFactory : ISqlConnectionFactory
    {
        private readonly IConfiguration _configuration;

        public SqlConnectionFactory(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public SqlConnection CreateConnection()
        {
            try
            {

                string cs = _configuration.GetConnectionString("DefaultConnection");
                return new SqlConnection(cs);
            }
            catch(Exception ex)
            {
                throw;
            }
        }
    }
}
