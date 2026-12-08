"use client";

import { msg } from "@lingui/core/macro";
import { Menu } from "@mantine/core";
import { NavMenu } from "@radio-aktywne/ui";
import { TbLogout } from "react-icons/tb";

import type { IdentityWidgetInput } from "./types";

import { useLocalization } from "../../../localization/hooks/use-localization";
import { useIdentity } from "../../hooks/use-identity";

export function IdentityWidget({}: IdentityWidgetInput) {
  const { identity } = useIdentity();
  const { localization } = useLocalization();

  if (identity.user === null) return null;

  return (
    <NavMenu label={identity.user.traits.names.display}>
      <Menu.Item component="a" href="/auth/logout" leftSection={<TbLogout />}>
        {localization.localize(msg({ message: "Logout" }))}
      </Menu.Item>
    </NavMenu>
  );
}
