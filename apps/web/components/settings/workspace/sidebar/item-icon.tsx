/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import type { IconGlyph } from "@makeplane/propel/components/icon";
import {
  AccessAndRolesOutline,
  AuditLogsOutline,
  BuildingOutline,
  CustomersOutline,
  DashboardsOutline,
  ExportOutline,
  InitiativeOutline,
  LibraryOutline,
  MembersOutline,
  TeamspacesOutline,
  TemplatesOutline,
  UserCogOutline,
  WebhooksOutline,
  WorkItemsOutline,
} from "@makeplane/propel/icons";
// plane imports
import type { ISvgIcons } from "@plane/blocks/icons";
import type { TWorkspaceSettingsTabs } from "@plane/types";

export const WORKSPACE_SETTINGS_ICONS: Record<TWorkspaceSettingsTabs, IconGlyph | React.FC<ISvgIcons>> = {
  general: BuildingOutline,
  members: MembersOutline,
  export: ExportOutline,
  webhooks: WebhooksOutline,
  "issue-types": WorkItemsOutline,
  customers: CustomersOutline,
  teamspaces: TeamspacesOutline,
  initiatives: InitiativeOutline,
  dashboards: DashboardsOutline,
  roles: AccessAndRolesOutline,
  audit: AuditLogsOutline,
  wiki: LibraryOutline,
  scim: UserCogOutline,
  "project-templates": TemplatesOutline,
};
