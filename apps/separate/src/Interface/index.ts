import { ArraySchema, ObjectSchema } from '../Validators';
import { ValidationSchemaType } from '../Types';

const testAsObject = <SchemaType extends ValidationSchemaType<SchemaType>>(
  schema: SchemaType,
): ((data: Record<keyof SchemaType, unknown>) => Record<keyof SchemaType, string[]>) =>
  new ObjectSchema<SchemaType>().binder(schema);

const testAsArray = <SchemaType extends ValidationSchemaType<SchemaType>>(
  schema: SchemaType,
): ((data: Record<keyof SchemaType, unknown>[]) => Record<keyof SchemaType, string[]>) =>
  new ArraySchema<SchemaType>().binder(schema);

export { testAsArray, testAsObject };
