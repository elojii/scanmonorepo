import { ScanSchema, scan } from '@repo/shared';
import { testAsArray, testAsObject } from './Interface';

type FormSchema = {
  text1: string;
  text2: string;
};

const schema: ScanSchema<FormSchema> = {
  text1: scan().minLength(2),
  text2: scan().minValue(2),
};

const testObject = testAsObject(schema);

const testArray = testAsArray(schema);

const resultObject = testObject({ text1: 'lala', text2: 'lala' });
const resultArray = testArray([
  { text1: 121, text2: 1 },
  { text1: 122, text2: 12 },
  { text1: 123, text2: 1 },
]); // binder here invokes vlaidation

console.log(resultObject);
console.log(resultArray);
