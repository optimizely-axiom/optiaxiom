import { Grid } from "@optiaxiom/react";

import { AlertDialogIcon } from "./AlertDialogIcon";
import { AlertIcon } from "./AlertIcon";
import { DialogIcon } from "./DialogIcon";

import styles from "./BoxIcon.module.css";

export const BoxIcon = () => (
  <Grid
    className={styles.icon}
    style={{
      transform: "rotate3d(1, 1, 0, 45deg)",
      transformStyle: "preserve-3d",
    }}
  >
    <DialogIcon className={styles.layer} transition="all" />
    <AlertIcon className={styles.layer} transition="all" />
    <AlertDialogIcon className={styles.layer} transition="all" />
  </Grid>
);
