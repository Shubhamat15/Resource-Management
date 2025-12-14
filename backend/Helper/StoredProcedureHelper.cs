    using System.Data;
    using Microsoft.Data.SqlClient;

    public static class StoredProcedureHelper
    {

    public static SqlCommand CreateStoredProcedureCommand(
            SqlConnection connection,
            string storedProcedureName,
            Dictionary<string, object>? parameters = null)
    {
        var command = new SqlCommand(storedProcedureName, connection)
        {
            CommandType = CommandType.StoredProcedure
        };

        try
        {
            if (parameters != null)
            {
                foreach (var param in parameters)
                {
                    command.Parameters.AddWithValue(param.Key, param.Value ?? DBNull.Value);
                }
            }

            return command;

        }
        catch
        {
            throw;
        }
    }
    }