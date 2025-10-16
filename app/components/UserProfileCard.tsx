import { GithubUser } from "../types/github";

interface UserProfileCardProps {
  user: GithubUser | null;
}

const UserProfileCard = ({ user }: UserProfileCardProps) => {
  return (
    <div>
      <img src={user?.avatar_url} alt={`Avatar de ${user?.name}`} />
      <h3>{user?.name}</h3>
      <a href={user?.html_url}>{user?.login}</a>
      <hr />

      <h4>Biografía</h4>
      <p>{user?.bio}</p>

      <hr />
      <h4>Estadísticas</h4>
      <p>Seguidores: {user?.followers}</p>
      <p>Repositorios públicos: {user?.public_repos}</p>
    </div>
  );
};

export default UserProfileCard;
