import { useForm } from "react-hook-form";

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

  const onSubmit = (data: FormValues) => {
    onSearch(data.username);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <label>Busca el usuario...</label>
      <input
        className="border border-white"
        type="text"
        {...register("username", { required: true })}
      />
      {errors.username && <p>"Ocurrió un error al buscar el usuario."</p>}
    </form>
  );
};

export default SearchBar;
