import { useForm } from "./ScanForm/useForm";
import { ScanResolver } from "./ScanValidation/ScanResolver";
import { scanCore } from "@repo/shared";

// 👇 type-only imports to avoid runtime resolution errors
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

// 👇 type-only re-exports so consumers can still use them
export type {
  MinLengthResolverInterface,
  MinValueResolverInterface,
  EmailResolverInterface,
  PublicScanConfig,
  TrimResolverInterface,
  NumericResolverInterface,
  ScanSchema,
};
