import {
  Card,
  CardHeader,
  CardRadio,
  Grid,
  RadioGroup,
} from "@optiaxiom/react";

const templates = [
  {
    description: "Displays a message as a bar at top of page",
    label: "Banner",
    value: "banner",
  },
  {
    description: "Places an icon of your choice on any element of the page",
    label: "Celebrate",
    value: "celebrate",
  },
  {
    description: "Displays a number of views or purchases for a duration",
    label: "Social proof",
    value: "social-proof",
  },
];

export function App() {
  return (
    <RadioGroup asChild defaultValue="banner" name="template">
      <Grid gridTemplateColumns={["1", "3"]}>
        {templates.map(({ description, label, value }) => (
          <Card key={value}>
            <CardHeader
              addonBefore={<CardRadio value={value} />}
              description={description}
            >
              {label}
            </CardHeader>
          </Card>
        ))}
      </Grid>
    </RadioGroup>
  );
}
