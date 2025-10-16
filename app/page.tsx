"use client";

import { useState } from "react";
import { GithubRepo, GithubUser } from "./types/github";
import SearchBar from "./components/SearchBar";
import UserProfileCard from "./components/UserProfileCard";
import RepoList from "./components/RepoList";

export default function Home() {
  const [userData, setUserData] = useState<GithubUser | null>(null);
  const [repoList, setRepoList] = useState<GithubRepo[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (username: string) => {
    setIsLoading(true);
    setUserData(null);
    setRepoList([]);
    setError(null);

    try {
      // Usamos Promise.all para que ambas peticiones se ejecuten en paralelo, mejorando el rendimiento.
      const [userResponse, repoResponse] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`),
        fetch(`https://api.github.com/users/${username}/repos`),
      ]);

      if (userResponse.status === 404) {
        throw new Error("UserNotFound");
      }

      if (!userResponse.ok || !repoResponse.ok) {
        throw new Error("Network response was not ok");
      }

      const fetchedUser = (await userResponse.json()) as GithubUser;
      const fetchedRepos = (await repoResponse.json()) as GithubRepo[];

      setUserData(fetchedUser);
      setRepoList(fetchedRepos);
    } catch (err: any) {
      if (err.message === "UserNotFound") {
        setError(
          `El usuario "${username}" no fue encontrado. Intenta con otro.`
        );
      } else {
        setError(
          "Ocurrió un error al contactar la API de GitHub. Inténtalo de nuevo más tarde."
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <div className="w-full max-w-4xl p-8 bg-white rounded-lg shadow-lg">
        <h1 className="text-3xl text-center font-bold mb-6">Github Searcher</h1>

        <SearchBar onSearch={handleSearch} />

        {isLoading ? (
          <div className="text-center py-8">
            <p className="text-lg text-gray-600">Buscando...</p>
          </div>
        ) : (
          <>
            {error && (
              <p className="pt-4 text-center font-bold text-red-600">{error}</p>
            )}

            {/* Contenedor para mostrar los resultados en dos columnas en pantallas grandes */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
              {userData && (
                <div className="lg:col-span-1">
                  <UserProfileCard user={userData} />
                </div>
              )}
              {repoList.length > 0 && (
                <div className="lg:col-span-2">
                  <RepoList repos={repoList} />
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
