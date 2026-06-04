import { Table, Flex, Text, Badge, Box } from "@radix-ui/themes";
import { AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { DisplayVehicle, ActionType } from "@/constants";
import { LogActionDialog } from "../log-action-dialog/log-action-dialog";

export function VehicleTable({
  vehicles,
  columns,
  actionTypes,
}: {
  vehicles: DisplayVehicle[];
  columns: string[];
  actionTypes: ActionType[];
}) {
  return (
    <Table.Root variant="surface" className="glass-card">
      <Table.Header>
        <Table.Row>
          {columns.map((col) => (
            <Table.ColumnHeaderCell key={col}>{col}</Table.ColumnHeaderCell>
          ))}
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {vehicles.map((vehicle) => {
          const isAging = vehicle.daysInInventory > 90;
          return (
            <Table.Row
              key={vehicle.id}
              align="center"
            >
              <Table.RowHeaderCell>
                <Flex direction="column">
                  <Text size="3" weight="bold">
                    {vehicle.year} {vehicle.make}
                  </Text>
                  <Text size="2" color="gray">
                    {vehicle.model}
                  </Text>
                </Flex>
              </Table.RowHeaderCell>
              <Table.Cell>
                <Text size="2" color="gray">
                  {vehicle.vin}
                </Text>
              </Table.Cell>
              <Table.Cell>
                <Text size="3" weight="bold">
                  ${vehicle.price.toLocaleString()}
                </Text>
              </Table.Cell>
              <Table.Cell>
                <Flex direction="column" gap="1" align="start">
                  {isAging ? (
                    <Badge color="tomato" variant="soft" size="2">
                      <AlertTriangle size={12} style={{ marginRight: 4 }} />{" "}
                      Aging
                    </Badge>
                  ) : (
                    <Badge color="grass" variant="soft" size="2">
                      <CheckCircle size={12} style={{ marginRight: 4 }} />{" "}
                      Healthy
                    </Badge>
                  )}
                  <Flex align="center" gap="1">
                    <Clock
                      size={12}
                      color={isAging ? "var(--danger)" : "var(--success)"}
                    />
                    <Text size="1" color={isAging ? "tomato" : "gray"}>
                      {vehicle.daysInInventory} Days
                    </Text>
                  </Flex>
                </Flex>
              </Table.Cell>
              <Table.Cell>
                {vehicle.actionId ? (
                  <Flex direction="column" gap="1" align="start">
                    <Text size="2" weight="bold" color="blue">
                      {vehicle.actionName}
                    </Text>
                    <Text size="1" color="gray">
                      {formatDistanceToNow(
                        new Date(vehicle.actionDateLogged!),
                        { addSuffix: true },
                      )}
                    </Text>
                  </Flex>
                ) : (
                  <Text size="2" color="gray">
                    None
                  </Text>
                )}
              </Table.Cell>
              <Table.Cell>
                {isAging && (
                  <LogActionDialog
                    vehicle={vehicle}
                    actionTypes={actionTypes}
                  />
                )}
              </Table.Cell>
            </Table.Row>
          );
        })}
      </Table.Body>
    </Table.Root>
  );
}
