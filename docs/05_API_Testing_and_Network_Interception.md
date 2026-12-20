# 5. API Testing and Network Interception

## 5.1 Objective

The objective of this phase is to perform API testing and demonstrate network interception and API mocking using Playwright.

The implementation covers HTTP methods, API response validation, request interception, and custom mocked responses.

## 5.2 API Testing

API testing verifies the communication between software components by sending HTTP requests and checking the responses.

Playwright's built-in `request` fixture is used to send API requests without opening a browser.

The DummyJSON practice API is used for CRUD demonstrations.

## 5.3 HTTP Methods

The following HTTP methods are implemented:

| Method | Purpose | Test Case ID |
|---|---|---|
| GET | Retrieve product information | TC-API-01 |
| POST | Create a simulated product | TC-API-02 |
| PUT | Replace product information | TC-API-03 |
| PATCH | Partially update product information | TC-API-04 |
| DELETE | Delete a product in the practice API | TC-API-05 |

## 5.4 GET Request

The GET method retrieves product information from the API.

The test sends a request to `/products/1` and verifies the HTTP status code, product ID, title, and price.

## 5.5 POST Request

The POST method sends new product information to the API.

The test sends a product title, price, description, and category and verifies the returned response.

## 5.6 PUT Request

The PUT method sends replacement product information.

The test verifies that the response contains the updated product title and price.

## 5.7 PATCH Request

The PATCH method updates selected fields of an existing resource.

The test sends a new product price and verifies the returned value.

## 5.8 DELETE Request

The DELETE method sends a request to delete a product.

The test verifies the response status and the `isDeleted` property.

The practice API simulates CRUD operations; these operations do not permanently modify its database.

## 5.9 Network Interception

Network interception allows Playwright to capture browser requests before they are sent to the actual server.

The `page.route()` method is used to register a route handler for a matching request.

## 5.10 API Mocking

API mocking replaces an actual server response with a custom response.

The `route.fulfill()` method returns a predefined JSON response containing sample product information.

The test triggers a browser request and verifies the mocked product data.

The mock endpoint is created specifically for this test and is not a real Daraz production API endpoint.

## 5.11 Test Execution and Analysis

The API and network mocking tests are executed separately.

Playwright assertions validate HTTP status codes and response data.

Execution results are reviewed through the HTML report.

## 5.12 Conclusion

This phase demonstrates API testing using GET, POST, PUT, PATCH, and DELETE methods.

It also demonstrates network interception and API mocking using Playwright. These features allow automated tests to verify API behavior independently and simulate controlled server responses.