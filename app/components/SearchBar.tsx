import { useForm, SubmitHandler } from "react-hook-form";

interface SearchBarProps {
  onSearch: (username: string) => void;
}

type FormValues = {
  username: string;
};

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    onSearch(data.username);
  };

  return (
    <form className="py-4 max-w-md mx-auto" onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col gap-2">
        <label htmlFor="username" className="text-lg font-medium text-gray-700">
          Ingresa un usuario de GitHub
        </label>
        <div className="flex gap-2">
          <input
            id="username"
            className="flex-grow border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            type="text"
            placeholder="Ej: rogerxm"
            {...register("username", {
              required: "El nombre de usuario es requerido.",
            })}
          />
          <button
            type="submit"
            className="border rounded-lg px-6 py-2 bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors duration-300 cursor-pointer"
          >
            Buscar
          </button>
        </div>
      </div>

      {errors.username && (
        <p className="pt-2 text-sm font-bold text-red-600">
          {errors.username.message}
        </p>
      )}
    </form>
  );
};

export default SearchBar;
