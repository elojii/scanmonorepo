import { scanCore } from '@repo/shared';

type ValidationSchemaType<SchemaType> = {
  [Key in keyof SchemaType]: scanCore.ScanObject; // or some more specific type based on validation rules
};

type DataObjectSchemaType<SchemaType> = Record<keyof SchemaType, unknown>;
type DataArraySchemaType<SchemaType> = Record<keyof SchemaType, unknown>[];

export { DataArraySchemaType, DataObjectSchemaType, ValidationSchemaType };
