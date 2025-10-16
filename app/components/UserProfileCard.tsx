import { GithubUser } from "../types/github";

interface UserProfileCardProps {
  user: GithubUser | null;
}

const UserProfileCard = ({ user }: UserProfileCardProps) => {
  if (!user) {
    return null;
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
      <div className="flex flex-col items-center">
        {/* Avatar del usuario */}
        <img
          className="w-28 h-28 rounded-full object-cover border-4 border-gray-100 shadow-sm"
          src={user.avatar_url}
          alt={`Avatar de ${user.name}`}
        />

        {/* Nombre y usuario */}
        <div className="mt-4 text-center">
          <h3 className="text-3xl font-bold text-gray-900">{user.name}</h3>
          <a
            href={user.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-md font-medium text-blue-600 hover:text-blue-800 transition-colors duration-300"
          >
            @{user.login}
          </a>
        </div>

        {/* Biografía */}
        {user.bio && (
          <p className="mt-4 text-center text-gray-600">{user.bio}</p>
        )}

        {/* Separador */}
        <hr className="w-full border-t border-gray-200 my-6" />

        {/* Sección de Estadísticas */}
        <div className="flex justify-center gap-8 w-full">
          <div className="text-center">
            <span className="text-2xl font-bold text-gray-900">
              {user.followers}
            </span>
            <span className="text-sm text-gray-500 block">Seguidores</span>
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold text-gray-900">
              {user.public_repos}
            </span>
            <span className="text-sm text-gray-500 block">Repositorios</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileCard;
