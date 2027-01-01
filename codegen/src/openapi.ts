import type { OpenAPIV3_1 } from "openapi-types";

// openapi-types 12.x retains 3.0 parameters and intersects 3.0 operations
// into PathItemObject. Replace those fields so nested schemas accept 3.1 types.
export type ParameterObject = Omit<
  OpenAPIV3_1.ParameterObject,
  "schema" | "content"
> & {
  schema?: OpenAPIV3_1.SchemaObject | OpenAPIV3_1.ReferenceObject;
  content?: Record<string, OpenAPIV3_1.MediaTypeObject>;
};
export type OperationObject<T extends object = object> = Omit<
  OpenAPIV3_1.OperationObject<T>,
  "parameters"
> &
  DeprecationExtensions & {
    parameters?: (ParameterObject | OpenAPIV3_1.ReferenceObject)[];
    "x-codegen"?: { method_name?: string };
  };
export type DeprecationExtensions = {
  "x-deprecation-notice"?: string;
  "x-deprecation"?: {
    description?: string;
    date?: string;
    sunset?: string;
    "successor-version"?: string;
    documentation?: string;
  };
};
export type PathItemObject = Omit<
  OpenAPIV3_1.PathItemObject,
  OpenAPIV3_1.HttpMethods | "parameters"
> & {
  parameters?: (ParameterObject | OpenAPIV3_1.ReferenceObject)[];
} & { [method in OpenAPIV3_1.HttpMethods]?: OperationObject };
export type Document<T extends object = object> = Omit<
  OpenAPIV3_1.Document<T>,
  "paths" | "tags"
> & {
  paths?: Record<string, PathItemObject | undefined>;
  tags?: ResourceTag[];
  "x-tagGroups"?: { name: string; tags: string[] }[];
};

export type ResourceTag = OpenAPIV3_1.TagObject & {
  parent?: string;
  "x-displayName"?: string;
};
