/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { isEmpty } from "lodash-es";
// plane internal packages
import { API_BASE_URL } from "@plane/constants";
import type { IFormattedInstanceConfiguration } from "@plane/types";
// components
import { OAuthProviderForm } from "@/components/authentication/oauth-provider-form";
import type { TControllerInputFormField } from "@/components/common/controller-input";
import type { TCopyField } from "@/components/common/copy-field";
// hooks
import { useOAuthProviderConfigForm } from "@/hooks/use-oauth-provider-config-form";

// StackBlaze fork: one form for the LDAP, OIDC and SAML settings pages.
type Field = {
  key: string;
  type: "text" | "password";
  label: string;
  required?: boolean;
};

type Props = {
  config: IFormattedInstanceConfiguration;
  title: string;
  enableKey: string;
  fields: Field[];
  callbackPath: string;
};

type ExtFormValues = Record<string, string>;

export function InstanceExtConfigForm(props: Props) {
  const { config, title, enableKey, fields, callbackPath } = props;
  const configValues = config as unknown as Record<string, string | undefined>;
  const defaultValues: ExtFormValues = Object.fromEntries([
    ...fields.map((field) => [field.key, configValues[field.key] || ""]),
    [enableKey, configValues[enableKey] || "0"],
  ]);
  const {
    control,
    formState: { errors },
    onSave,
  } = useOAuthProviderConfigForm<ExtFormValues>(title, defaultValues);

  const originURL = !isEmpty(API_BASE_URL) ? API_BASE_URL : typeof window !== "undefined" ? window.location.origin : "";

  const formFields: TControllerInputFormField<ExtFormValues>[] = fields.map((field) => ({
    key: field.key,
    type: field.type,
    label: field.label,
    placeholder: "",
    error: Boolean(errors[field.key]),
    required: !!field.required,
  }));

  const serviceDetails: TCopyField[] = [
    {
      key: "Callback_URI",
      label: "Callback URI",
      url: `${originURL}${callbackPath}`,
      description: <>Register this URL with your identity provider.</>,
    },
  ];

  return (
    <OAuthProviderForm
      providerName={title}
      control={control}
      formFields={formFields}
      switchField={{ name: enableKey, label: title }}
      onSave={onSave}
      serviceDetails={serviceDetails}
    />
  );
}
