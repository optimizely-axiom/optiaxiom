import { Group } from "@optiaxiom/react";

import { IconBox } from "./IconBox";

import styles from "./ColorsIcon.module.css";

export const ColorsIcon = () => (
  <Group w="xl">
    <IconBox bg="bg.information" className={styles.swatch} flex="1" h="lg" />
  </Group>
);
