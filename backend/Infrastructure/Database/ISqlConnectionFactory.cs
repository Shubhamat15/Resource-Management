using Microsoft.Data.SqlClient;

namespace finalproject.Infrastructure.Database
{
    public interface ISqlConnectionFactory
    {

        public SqlConnection CreateConnection();
    }
}
