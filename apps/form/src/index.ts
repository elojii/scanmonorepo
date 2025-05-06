import { useForm } from "./ScanForm/useForm";
import { ScanResolver } from "./ScanValidation/ScanResolver";
import { scanCore } from "@repo/shared";

import type {
  MinLengthResolverInterface,
  MinValueResolverInterface,
  TrimResolverInterface,
  NumericResolverInterface,
  EmailResolverInterface,
  PublicScanConfig,
  ScanSchema,
} from "@repo/shared";

const scan = scanCore.scan;

export { scan, useForm, ScanResolver };

export type {
  MinLengthResolverInterface,
  MinValueResolverInterface,
  EmailResolverInterface,
  PublicScanConfig,
  TrimResolverInterface,
  NumericResolverInterface,
  ScanSchema,
};
