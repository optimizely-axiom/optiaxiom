import { IconFileLines } from "@optiaxiom/icons";
import {
  Group,
  Link,
  Text,
  TooltipAnchor,
  TooltipContent,
  TooltipRoot,
  TooltipTrigger,
} from "@optiaxiom/react";

export function App() {
  return (
    <TooltipRoot>
      <TooltipAnchor asChild>
        <Group
          alignItems="center"
          border="1"
          fontSize="md"
          gap="8"
          p="12"
          rounded="md"
          w="224"
        >
          <IconFileLines />
          <TooltipTrigger asChild>
            <Link href="data:,">
              <Text truncate>Quarterly business review materials</Text>
            </Link>
          </TooltipTrigger>
        </Group>
      </TooltipAnchor>
      <TooltipContent side="right">
        Quarterly business review materials for the leadership team
      </TooltipContent>
    </TooltipRoot>
  );
}
