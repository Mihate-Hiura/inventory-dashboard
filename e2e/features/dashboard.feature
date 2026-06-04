Feature: Inventory Dashboard Core Features
  As a dealership manager
  I want to view, filter, and log actions on vehicles in the dashboard
  So that I can effectively manage my inventory

  Scenario: View inventory dashboard statistics
    Given I navigate to the inventory dashboard
    Then I should see the dashboard heading "Intelligent Inventory Dashboard"
    And I should see the "Total Vehicles" statistic
    And I should see the "Total Value" statistic
    And I should see the "Aging Stock" statistic
    And I should see the table with the columns: Vehicle, VIN, Price, Status, Recent Action

  Scenario: Filter vehicles by make
    Given I navigate to the inventory dashboard
    When I select the "Make" filter "Toyota"
    Then I should only see vehicles with the text "Toyota" in the table
    And I should not see vehicles with the text "Honda"

  Scenario: Filter vehicles by age
    Given I navigate to the inventory dashboard
    When I select the "Age" filter "> 90 Days"
    Then I should only see vehicles with the text "Aging" in the table
    And I should not see vehicles with the text "Healthy"

  Scenario: Log an action on an aging vehicle
    Given I navigate to the inventory dashboard
    When I click "Log Action" for an aging vehicle
    And I select "Price Reduction Planned" from the action dropdown
    And I enter "Will reduce by $500 next week" in the notes textarea
    And I click the "Save Action" button
    Then the action should be logged successfully
    And I should see "Price Reduction Planned" on the vehicle row
