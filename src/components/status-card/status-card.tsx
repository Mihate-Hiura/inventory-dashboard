import { Card, Flex, Text, Heading } from "@radix-ui/themes";

export function StatusCard({
  title,
  content,
}: {
  title: string;
  content: string;
}) {
  return (
    <Card>
      <Flex direction="column" gap="2">
        <Text size="2">
          {title}
        </Text>
        <Heading size="6">{content}</Heading>
      </Flex>
    </Card>
  );
}
