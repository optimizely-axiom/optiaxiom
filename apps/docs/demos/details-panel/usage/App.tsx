import {
  Box,
  Button,
  DetailsPanel,
  DetailsPanelBody,
  DetailsPanelFooter,
  DetailsPanelHeader,
} from "@optiaxiom/react";

export function App() {
  return (
    <Box bg="bg.page" p="24" style={{ height: "75vh", width: "300px" }}>
      <DetailsPanel>
        <DetailsPanelHeader>Panel Title</DetailsPanelHeader>
        <DetailsPanelBody>This is the details panel body</DetailsPanelBody>
        <DetailsPanelFooter>
          <Button>Share</Button>
        </DetailsPanelFooter>
      </DetailsPanel>
    </Box>
  );
}
