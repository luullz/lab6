Feature: API Endpoints Testing

  Background:
    Given the server is running at "http://localhost:3000"

  Scenario: Health check endpoint returns OK
    When I send a GET request to "/health"
    Then the response status should be 200
    And the response body should contain "status" with value "ok"

  Scenario: Get all users
    When I send a GET request to "/api/users"
    Then the response status should be 200
    And the response should be an array

  Scenario: Get user by ID
    When I send a GET request to "/api/users/1"
    Then the response status should be 200
    And the response body should contain "id" with value 1

  Scenario: Create new user
    When I create a new user with name "Cucumber User"
    Then the response status should be 201
    And the response body should contain "name" with value "Cucumber User"

  Scenario: Get non-existent user returns 404
    When I send a GET request to "/api/users/999"
    Then the response status should be 404