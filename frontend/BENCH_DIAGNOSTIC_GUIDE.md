# Bench Report Diagnostic Guide

## Problem Analysis
The Bench Report page shows "No employees on bench" - this indicates one of the following:

1. **API is not responding** - Backend endpoint is down or unreachable
2. **API returns empty data** - No bench employees in database
3. **Wrong response format** - Data structure doesn't match expected schema
4. **CORS error** - Browser blocking the request

## How to Diagnose

### Step 1: Open Diagnostic Tool
Navigate to: `http://localhost:5000/html/bench-diagnostic.html` (or your local port)

### Step 2: Run Tests
Click **"Test API Endpoints"** button to check:
- ✅ Does backend respond?
- ✅ What's the response format?
- ✅ Is data empty or populated?

### Step 3: Check Browser Console
Open DevTools (F12) → Console tab to see detailed logs:
- Network requests status
- Response data
- Error messages

## Common Issues & Solutions

### Issue 1: "ERR_CONNECTION_REFUSED"
**Cause:** Backend API not running
**Solution:** 
```bash
# Start your backend API on port 5188
# Example for .NET API:
dotnet run --urls="http://localhost:5188"
```

### Issue 2: "404 Not Found"
**Cause:** Endpoint doesn't exist on backend
**Solution:**
- Verify endpoint name: `/api/Bench/list`
- Check backend controller has BenchController
- Confirm method is implemented

### Issue 3: "Empty Response []"
**Cause:** Backend returns empty array (no bench employees)
**Solution:**
- Insert test data into database
- Check if employees are marked as "on bench" status
- Verify query logic in backend

### Issue 4: "200 OK but wrong data"
**Cause:** Response format doesn't match expected schema
**Expected format:**
```json
[
  {
    "empID": 1,
    "fullName": "John Doe",
    "email": "john@company.com",
    "designation": "Developer",
    "experienceInYears": 5,
    "daysOnBench": 30,
    "skills": "Java,Spring",
    "availableFrom": "2025-01-15"
  }
]
```

**Solution:** Check backend returns correct field names and types

## Testing with Mock Data

If API is not working yet, test UI with mock data:

1. Open Reports page
2. Open Browser Console (F12)
3. Run command:
```javascript
benchDebug.useMockData()
```

If mock data works, issue is with API/backend.

## API Endpoints to Test

```
POST http://localhost:5188/api/Bench/list
POST http://localhost:5188/api/Bench/percentage
POST http://localhost:5188/api/Bench/skills
POST http://localhost:5188/api/Bench/relevant-for-project
```

All should accept empty JSON body: `{}`

## Expected Response Structure

### /api/Bench/list Response
```json
[
  {
    "empID": 1,
    "fullName": "Employee Name",
    "email": "email@company.com",
    "designation": "Job Title",
    "experienceInYears": 5,
    "daysOnBench": 30,
    "skills": "Skill1, Skill2",
    "availableFrom": "2025-01-15"
  }
]
```

### /api/Bench/percentage Response
```json
{
  "benchPercentage": 15.5,
  "percentage": 15.5
}
```

## Files Added for Debugging

1. **bench-debug.js** - Debug utilities in Reports page console
2. **bench-diagnostic.html** - Standalone diagnostic tool
3. **bench-test.js** - API testing functions

## How to Use Debug Tools in Reports Page

```javascript
// In browser console on Reports page:

// Test all endpoints
benchDebug.testAllEndpoints()

// Load mock data
benchDebug.useMockData()

// Reload bench report
benchDebug.reloadBench()

// Check API responses
console.log(benchDebug.apiResponses)
```

## Next Steps

1. ✅ Verify backend is running
2. ✅ Check endpoint exists and responds
3. ✅ Verify data format matches expected schema
4. ✅ Insert test data if empty
5. ✅ Test with mock data to verify UI works
6. ✅ Review browser console for any errors

## Still Having Issues?

Check:
- Backend logs for SQL errors
- Database connection string
- Stored procedure execution (if using stored procs)
- CORS configuration on backend
- Request/response headers in Network tab
