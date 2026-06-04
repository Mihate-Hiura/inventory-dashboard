import { Heading, Flex, Grid, Box } from "@radix-ui/themes";

import { makeService } from "@/services/make-service/make-service";
import { modelService } from "@/services/model-service/model-service";
import { actionService } from "@/services/action-service/action-service";
import { actionTypeService } from "@/services/action-type-service/action-type-service";
import { SearchBar } from "@/components/search-bar/search-bar";
import {
  FilterDropDown,
  FilterItem,
  FilterProps,
} from "@/components/filter-drop-down/filter-drop-down";
import { DisplayVehicle } from "@/constants";
import { vehicleService } from "@/services/vehicle-service/vehicle-service";
import { StatusCard } from "@/components/status-card/status-card";
import { VehicleTable } from "@/components/vehicle-table/vehicle-table";
import { SearchParams } from "@/constants/params.constants";

export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const search = params.search || "";
  const makeFilter = params.make || "all";
  const modelFilter = params.model || "all";
  const ageFilter = params.age || "all";

  const rawVehicles = await vehicleService.getAll({
    search,
    makeId: makeFilter,
    modelId: modelFilter,
    age: ageFilter,
  });
  const allVehicles = await vehicleService.getAll();
  const makes = await makeService.getAll();
  const models = await modelService.getAll();
  const actions = await actionService.getAll();
  const actionTypes = await actionTypeService.getAll();

  const vehicles: DisplayVehicle[] = rawVehicles.map((v) => {
    const model = models.find((m) => m.id === v.modelId);
    const make = makes.find((m) => m.id === model?.makeId);
    const action = actions.find((a) => a.id === v.actionId);

    return {
      ...v,
      make: make?.name || "Unknown",
      model: model?.name || "Unknown",
      actionName: action?.name,
      actionNote: action?.note,
      actionDateLogged: action?.dateLogged,
    };
  });

  const ageOptions: FilterItem[] = [
    { id: "new", name: "0 - 30 Days" },
    { id: "standard", name: "31 - 90 Days" },
    { id: "aging", name: "> 90 Days" },
  ];

  const filteredModels: FilterItem[] =
    makeFilter === "all"
      ? models
      : models.filter((m) => m.makeId === makeFilter);

  const filters: FilterProps[] = [
    {
      name: "Make",
      paramName: "make",
      value: makeFilter,
      options: makes,
      placeholder: "All Makes",
    },
    {
      name: "Model",
      paramName: "model",
      value: modelFilter,
      options: filteredModels,
      placeholder: "All Models",
    },
    {
      name: "Age",
      paramName: "age",
      value: ageFilter,
      options: ageOptions,
      placeholder: "All Ages",
    },
  ];

  const statusContent = [
    {
      title: "Total Vehicles",
      content: allVehicles.length.toString(),
    },
    {
      title: "Total Value",
      content: allVehicles
        .reduce((acc, v) => acc + v.price, 0)
        .toLocaleString(),
    },
    {
      title: "Aging Stock (>90 Days)",
      content: allVehicles
        .filter((v) => v.daysInInventory > 90)
        .length.toString(),
    },
  ];
  return (
    <Box py="6" px="6" style={{ maxWidth: "100%" }}>
      <Flex direction="column" gap="6">
        <Flex justify="between" align="center" wrap="wrap" gap="4">
          <Heading size="8">Intelligent Inventory Dashboard</Heading>

          <Flex gap="3" align="center" wrap="wrap">
            <SearchBar initialValue={search} />
            <FilterDropDown filters={filters} />
          </Flex>
        </Flex>

        <Grid columns={{ initial: "1", sm: "3" }} gap="4">
          {statusContent.map((status) => (
            <StatusCard key={status.title} {...status} />
          ))}
        </Grid>

        <VehicleTable
          vehicles={vehicles}
          columns={["Vehicle", "VIN", "Price", "Status", "Recent Action", ""]}
          actionTypes={actionTypes}
        />
      </Flex>
    </Box>
  );
}
