import { GithubRepo } from "../types/github";

interface RepoListProps {
  repos: GithubRepo[];
}

const RepoList = ({ repos }: RepoListProps) => {
  return (
    <div className="max-w-md mx-auto mt-8 w-full">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
        Repositorios Públicos
      </h3>

      {repos.length > 0 ? (
        <ul className="space-y-4">
          {repos.map((repo) => (
            <li key={repo.id}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:shadow-md hover:border-blue-400 transition-all duration-300"
              >
                {/* Nombre del repositorio */}
                <p className="font-semibold text-blue-600 truncate">
                  {repo.name}
                </p>

                {/* Lenguaje */}
                <p className="text-sm text-gray-800 italic mt-1">
                  {repo.language}
                </p>

                {/* Descripción del repositorio (si existe) */}
                {repo.description && (
                  <p className="text-sm text-gray-600 mt-1">
                    {repo.description}
                  </p>
                )}

                {/* Última actualización */}
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-bold">Última actualización:</span>{" "}
                  {repo.updated_at}
                </p>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        // Mensaje que se muestra si no hay repositorios.
        <div className="text-center bg-gray-50 p-6 rounded-lg">
          <p className="text-gray-600">
            Este usuario no tiene repositorios públicos.
          </p>
        </div>
      )}
    </div>
  );
};

export default RepoList;
