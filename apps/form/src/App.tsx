import { useForm } from "./ScanForm/useForm";
import { ScanSchema, scan } from "@repo/shared";
import { ScanResolver } from "./ScanValidation/ScanResolver";

type LoginForm = {
  name: string;
  age: string;
};

const chainOfChecks: ScanSchema<LoginForm> = {
  age: scan().minLength(31),
  name: scan().minLength(32),
};

export default function App() {
  const { register, handleSubmit, errors, useManipulate, useClearErrors } = useForm<LoginForm>({
    defaultSchema: {
      age: "24",
      name: "test@gmail.com",
    },
    onSuccess: (data) => console.log(data),
    resolver: ScanResolver<LoginForm>(chainOfChecks),
  });

  const { value, toFocus } = useManipulate("name");
  const { value: age } = useManipulate("age");

  const submit = async (data: LoginForm) => {
    console.log(data);
  };

  const clearErrors = useClearErrors();

  return (
    <>
      <form onSubmit={handleSubmit(submit)}>
        <p className="whitespace-pre-wrap" onClick={toFocus}>
          {value}
        </p>
        <p className="whitespace-pre-wrap">{age}</p>

        <div className="flex flex-col w-1/12 min-w-[125px]">
          <label htmlFor="name" className="text-sm font-semibold">
            Name
          </label>
          <input
            type="text"
            {...register("name", {
              required: true,
            })}
            className="mt-2 p-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors?.name}
        </div>

        <div className="flex flex-col w-1/12 min-w-[125px]">
          <label htmlFor="age" className="text-sm font-semibold">
            Age
          </label>
          <input
            type="text"
            {...register("age", {
              required: true,
            })}
            className="mt-2 p-2 border rounded-md border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors?.age}
        </div>

        <button
          type="submit"
          className="mt-4 p-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
        >
          Submit
        </button>

        <button type="button" onClick={() => clearErrors(["age", "name"])}>
          clear errors
        </button>
      </form>
    </>
  );
}
