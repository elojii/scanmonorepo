import { ScanErrorObjectType } from "../types/types";
import { isObjectEmpty } from "../ScanValidation/ScanUtils";

type FormHelpers<Schema extends object> = {
  submit: (data: Schema) => void | Promise<void>;
  resolver: <T extends Schema>(values: T) => ScanErrorObjectType<Schema>;
  handleSetFormErrors: (errors: ScanErrorObjectType<Schema>) => void;
  handleSetFormLoading: (loading: boolean) => void;
  onError?: (errors?: ScanErrorObjectType<Schema>) => void;
  onSuccess?: (data?: Schema) => void;
};

type WebFormHandler<Schema extends object> = {
  formEvent: React.FormEvent<HTMLFormElement>;
} & FormHelpers<Schema>;

type ReactNativeFormHandler<Schema extends object> = {
  values: Schema;
} & FormHelpers<Schema>;

type FormStrategy = {
  formHandler: <Schema extends object>(args: ReactNativeFormHandler<Schema> | WebFormHandler<Schema>) => void;
};

function isFormEvent(arg: unknown): arg is React.FormEvent<HTMLFormElement> {
  return (
    arg !== null &&
    typeof arg === "object" &&
    "preventDefault" in arg &&
    typeof (arg as React.FormEvent<HTMLFormElement>).preventDefault === "function"
  );
}

export class Context {
  private strategy: ReactNativeFormStrategy | WebFormStrategy | undefined;
  constructor() {
    if (typeof window !== "undefined" && typeof navigator !== "undefined") {
      const isReactNative = navigator.product === "ReactNative";

      this.strategy = this.setStrategy(isReactNative);
    }
  }

  setStrategy(isReactNative: boolean) {
    return isReactNative ? new ReactNativeFormStrategy() : new WebFormStrategy();
  }

  adaptedSubmit<Schema extends object>({
    handleSetFormErrors,
    submit,
    resolver,
    handleSetFormLoading,
    onError,
    onSuccess,
  }: FormHelpers<Schema>) {
    return (formEventOrValues: React.FormEvent<HTMLFormElement> | Schema) => {
      if (!this.strategy) return;

      if (isFormEvent(formEventOrValues)) {
        this.strategy.formHandler({
          formEvent: formEventOrValues,
          handleSetFormErrors,
          handleSetFormLoading,
          submit,
          resolver,
          onError,
          onSuccess,
        });
      } else {
        this.strategy.formHandler({
          values: formEventOrValues,
          handleSetFormLoading,
          handleSetFormErrors,
          submit,
          resolver,
          onError,
          onSuccess,
        });
      }
    };
  }
}

class WebFormStrategy implements FormStrategy {
  async formHandler<Schema extends object>(args: ReactNativeFormHandler<Schema> | WebFormHandler<Schema>) {
    const { formEvent, handleSetFormErrors, submit, resolver, handleSetFormLoading, onError, onSuccess } =
      args as WebFormHandler<Schema>;
    try {
      formEvent.preventDefault();

      handleSetFormLoading(true);

      const formData = new FormData(formEvent.currentTarget) as FormData & {
        entries: () => Array<unknown>;
      };
      const values = Object.fromEntries(formData.entries()) as Schema;

      const errors = resolver<Schema>(values);

      if (isObjectEmpty(errors)) {
        await Promise.resolve(submit(values));

        onSuccess?.(values);

        return;
      } else {
        handleSetFormErrors(errors);

        onError?.(errors);

        return;
      }
    } catch (error) {
      console.error(error);
    } finally {
      handleSetFormLoading(false);
    }
  }
}

class ReactNativeFormStrategy implements FormStrategy {
  async formHandler<Schema extends object>(args: ReactNativeFormHandler<Schema> | WebFormHandler<Schema>) {
    const { values, handleSetFormErrors, submit, resolver, handleSetFormLoading, onError, onSuccess } =
      args as ReactNativeFormHandler<Schema>;
    try {
      handleSetFormLoading(true);
      const errors = resolver<Schema>(values);

      if (isObjectEmpty(errors)) {
        onSuccess?.(values);

        return await Promise.resolve(submit(values));
      } else {
        onError?.(errors);

        return handleSetFormErrors(errors);
      }
    } catch (error) {
      console.error(error);
    } finally {
      handleSetFormLoading(false);
    }
  }
}
