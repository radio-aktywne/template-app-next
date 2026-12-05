import { Center, Loader } from "@mantine/core";

import type { LoadingWidgetInput } from "./types";

export function LoadingWidget({ color, type }: LoadingWidgetInput) {
  return (
    <Center h="100%">
      <Loader color={color} type={type} />
    </Center>
  );
}
