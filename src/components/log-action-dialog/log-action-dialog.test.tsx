import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { LogActionDialog } from "./log-action-dialog";
import { Theme } from "@radix-ui/themes";
import { useRouter } from "next/navigation";
import { vehicleService } from "@/services/vehicle-service/vehicle-service";

jest.mock("next/navigation", () => ({
  useRouter: jest.fn(),
}));

jest.mock("@/services/vehicle-service/vehicle-service", () => ({
  vehicleService: {
    logAction: jest.fn(),
  },
}));

const mockVehicle = {
  id: "v1",
  make: "Toyota",
  model: "Camry",
  year: 2022,
  vin: "1T1",
  price: 25000,
  daysInInventory: 95,
  color: "Silver",
};

const mockActionTypes = [{ id: "act1", name: "Price Reduction Planned" }];

describe("LogActionDialog", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders trigger button", () => {
    (useRouter as jest.Mock).mockReturnValue({ refresh: jest.fn() });
    render(
      <Theme>
        <LogActionDialog
          vehicle={mockVehicle as any}
          actionTypes={mockActionTypes}
        />
      </Theme>,
    );
    expect(screen.getByText("Log Action")).toBeInTheDocument();
  });

  it("submits form correctly", async () => {
    const refreshMock = jest.fn();
    (useRouter as jest.Mock).mockReturnValue({ refresh: refreshMock });
    (vehicleService.logAction as jest.Mock).mockResolvedValue({});

    render(
      <Theme>
        <LogActionDialog
          vehicle={mockVehicle as any}
          actionTypes={mockActionTypes}
        />
      </Theme>,
    );

    fireEvent.click(screen.getByText("Log Action"));

    expect(screen.getByText("Actionable Insight")).toBeInTheDocument();

    const selectTrigger = screen.getByRole("combobox");
    fireEvent.click(selectTrigger);

    await waitFor(() => {
      expect(
        screen.getAllByText("Price Reduction Planned").length,
      ).toBeGreaterThan(0);
    });

    const options = screen.getAllByText("Price Reduction Planned");
    fireEvent.click(options[options.length - 1]);

    const textarea = screen.getByPlaceholderText("Enter details...");
    fireEvent.change(textarea, { target: { value: "Need to lower price" } });

    const saveButton = screen.getByText("Save Action");
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(vehicleService.logAction).toHaveBeenCalledWith(
        "v1",
        mockActionTypes[0],
        "Need to lower price",
      );
      expect(refreshMock).toHaveBeenCalled();
    });
  });
});
