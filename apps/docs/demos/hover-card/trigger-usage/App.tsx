import { IconEnvelope } from "@optiaxiom/icons";
import {
  Button,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Text,
} from "@optiaxiom/react";

export function App() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button
          appearance="subtle"
          aria-label="Notifications"
          icon={<IconEnvelope />}
        />
      </HoverCardTrigger>

      <HoverCardContent>
        <Text>Notification example content</Text>
      </HoverCardContent>
    </HoverCard>
  );
}
