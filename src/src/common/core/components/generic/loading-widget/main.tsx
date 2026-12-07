import { Loader } from "@mantine/core";
import { Center } from "@radio-aktywne/ui";

import type { LoadingWidgetInput } from "./types";

export function LoadingWidget(input: LoadingWidgetInput) {
  return (
    <Center>
      <Loader {...input} />
    </Center>
  );
}
