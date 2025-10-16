"use client";

import { useState } from "react";
import SearchBar from "./components/SearchBar";
import { GithubUser } from "./types/github";
import UserProfileCard from "./components/UserProfileCard";

export default function Home() {
  const [userData, setUserData] = useState<GithubUser | null>(null);
  const [repoList, setRepoList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (username: string) => {
    setIsLoading(true);
    setUserData(null);
    setRepoList([]);
    setError(null);

    try {
      const userResponse = await fetch(
        `https://api.github.com/users/${username}`
      );
      const repoResponse = await fetch(
        `https://api.github.com/users/${username}/repos`
      );

      if (!userResponse.ok) {
        throw new Error(`Error: ${userResponse.status}`);
      }

      if (!repoResponse.ok) {
        throw new Error(`Error: ${repoResponse.status}`);
      }

      const fetchedUser = (await userResponse.json()) as GithubUser;
      const fetchedRepos = await repoResponse.json();

      setUserData(fetchedUser);
      setRepoList(fetchedRepos);

      //   console.log(fetchedUser.bio);
      //   console.log(fetchedUser.login);
    } catch (error) {
      setError("No se pudo obtener el usuario.");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) return <p>Cargando...</p>;

  return (
    <div>
      <SearchBar onSearch={handleSearch} />

      {userData && <UserProfileCard user={userData} />}

      {error && <p>{error}</p>}
    </div>
  );
}
