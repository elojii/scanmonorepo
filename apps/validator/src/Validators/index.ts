import { ScanErrorType, utils } from '@repo/shared';
import { DataArraySchemaType, DataObjectSchemaType, ValidationSchemaType } from '../Types';

abstract class ObjectValidator<SchemaType> {
  abstract validate<Data extends DataObjectSchemaType<SchemaType>>(
    schema: SchemaType,
    data: Data,
  ): Record<keyof SchemaType, string[]>;
}

abstract class ArrayValidator<SchemaType> {
  abstract validate<Data extends DataArraySchemaType<SchemaType>>(
    schema: SchemaType,
    data: Data,
  ): Record<keyof SchemaType, string[]>;
}

class ObjectSchema<
  SchemaType extends ValidationSchemaType<SchemaType>,
> extends ObjectValidator<SchemaType> {
  public binder(schema: SchemaType) {
    return this.validate.bind(null, schema);
  }

  public validate<Data extends DataObjectSchemaType<SchemaType>>(
    schema: SchemaType,
    data: Data,
  ): Record<keyof SchemaType, string[]> {
    if (Object.keys(schema).length === 0) return [] as Record<keyof SchemaType, string[]>;

    const errors: ScanErrorType[] = [];

    for (const field in schema) {
      for (const scan of schema[field]._scanStore.scans) {
        const result = scan.resolver.handle.apply(scan.resolver, [
          field,
          ...utils.normalizeArgs(scan.value, data[field]),
        ]);

        if (result) errors.push(result);
      }
    }

    return utils.formattedErrors<keyof SchemaType>(errors);
  }
}

class ArraySchema<
  SchemaType extends ValidationSchemaType<SchemaType>,
> extends ArrayValidator<SchemaType> {
  public binder(schema: SchemaType) {
    return this.validate.bind(null, schema);
  }

  public validate<Data extends DataArraySchemaType<SchemaType>>(
    schema: SchemaType,
    data: Data,
  ): Record<keyof SchemaType, string[]> {
    if (!Array.isArray(data)) return [] as Record<keyof SchemaType, string[]>;

    const errors: ScanErrorType[] = [];

    for (const item of data) {
      for (const field in item) {
        for (const scan of schema[field]._scanStore.scans) {
          const result = scan.resolver.handle.apply(scan.resolver, [
            field,
            ...utils.normalizeArgs(scan.value, item[field]),
          ]);

          if (result) errors.push(result);
        }
      }
    }

    return utils.formattedErrors<keyof SchemaType>(errors);
  }
}

export { ArrayValidator, ObjectValidator, ObjectSchema, ArraySchema };
