"use client";

import { Popover, Button, Flex, Select, Text, Box } from "@radix-ui/themes";
import { Filter } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

export interface FilterProps {
  name: string;
  paramName: string;
  value: string;
  options: FilterItem[];
  placeholder: string;
}

export interface FilterItem {
  id: string;
  name: string;
}

export function FilterDropDown({ filters }: { filters: FilterProps[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const handleFilterChange = (paramName: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value && value !== "all") {
      params.set(paramName, value);
    } else {
      params.delete(paramName);
    }

    const makeFilter = filters.find((f) => f.paramName === "make")?.value;
    if (paramName === "make" && value !== makeFilter) {
      params.delete("model");
    }

    router.replace(`${pathname}?${params.toString()}`);
  };

  const activeFiltersCount = filters.filter(
    (f) => f.value && f.value !== "all",
  ).length;

  return (
    <Popover.Root>
      <Popover.Trigger>
        <Button variant="surface" color="gray" size="3" highContrast>
          <Filter size={16} /> Filters{" "}
          {activeFiltersCount > 0 && `(${activeFiltersCount})`}
        </Button>
      </Popover.Trigger>
      <Popover.Content width="300px">
        <Flex direction="column" gap="4">
          {filters.map((filter) => (
            <Box key={filter.paramName}>
              <Text size="2" mb="2" weight="bold">
                {filter.name}
              </Text>
              <Select.Root
                size="2"
                value={filter.value}
                onValueChange={(val) =>
                  handleFilterChange(filter.paramName, val)
                }
              >
                <Select.Trigger
                  placeholder={filter.placeholder}
                  style={{ width: "100%" }}
                />
                <Select.Content position="popper">
                  <Select.Item value="all">{filter.placeholder}</Select.Item>
                  {filter.options.map((option) => (
                    <Select.Item key={option.id} value={option.id}>
                      {option.name}
                    </Select.Item>
                  ))}
                </Select.Content>
              </Select.Root>
            </Box>
          ))}

          {activeFiltersCount > 0 && (
            <Button
              variant="ghost"
              color="gray"
              onClick={() => {
                router.replace(pathname);
              }}
              highContrast
            >
              Clear Filters
            </Button>
          )}
        </Flex>
      </Popover.Content>
    </Popover.Root>
  );
}
