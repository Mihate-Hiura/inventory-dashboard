"use client";
import { useState } from "react";
import { DisplayVehicle, ActionType } from "@/constants";
import { Dialog, Button, Flex, Text, Select, TextArea } from "@radix-ui/themes";
import { useRouter } from "next/navigation";
import { vehicleService } from "@/services/vehicle-service/vehicle-service";

export function LogActionDialog({
  vehicle,
  actionTypes,
}: {
  vehicle: DisplayVehicle;
  actionTypes: ActionType[];
}) {
  const [open, setOpen] = useState(false);
  const [actionId, setActionId] = useState("");
  const [actionNote, setActionNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const handleActionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionId) return;

    setSubmitting(true);
    try {
      const selectedActionType = actionTypes.find((a) => a.id === actionId);
      if (selectedActionType) {
        await vehicleService.logAction(
          vehicle.id,
          selectedActionType,
          actionNote,
        );
      }

      setOpen(false);
      setActionId("");
      setActionNote("");
      router.refresh();
    } catch (err) {
      console.error("Failed to log action", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger>
        <Button
          size="1"
          variant="soft"
          color="tomato"
          style={{ cursor: "pointer" }}
        >
          Log Action
        </Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Actionable Insight</Dialog.Title>
        <Dialog.Description size="2" mb="4">
          Log a status or proposed action for {vehicle.year} {vehicle.make}{" "}
          {vehicle.model}.
        </Dialog.Description>

        <form onSubmit={handleActionSubmit}>
          <Flex direction="column" gap="3">
            <label>
              <Text size="2" mb="1" weight="bold">
                Action / Status
              </Text>
              <Select.Root
                value={actionId}
                onValueChange={setActionId}
                required
              >
                <Select.Trigger
                  style={{ width: "100%" }}
                  placeholder="Select an action..."
                />
                <Select.Content position="popper">
                  {actionTypes.map((action) => (
                    <Select.Item key={action.id} value={action.id}>
                      {action.name}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
            </label>

            <label>
              <Text size="2" mb="1" weight="bold">
                Additional Notes
              </Text>
              <TextArea
                placeholder="Enter details..."
                value={actionNote}
                onChange={(e) => setActionNote(e.target.value)}
              />
            </label>

            <Flex gap="3" mt="4" justify="end">
              <Dialog.Close>
                <Button
                  variant="soft"
                  color="gray"
                  type="button"
                  style={{ cursor: "pointer" }}
                >
                  Cancel
                </Button>
              </Dialog.Close>
              <Button
                type="submit"
                disabled={submitting || !actionId}
                style={{ cursor: "pointer" }}
              >
                {submitting ? "Saving..." : "Save Action"}
              </Button>
            </Flex>
          </Flex>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
}
