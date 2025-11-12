import { useContext } from "react";
import AppContext from "../data/AppContext";
import ProfileCard from "./ProfileCard";

function ProfileGrid({ people, columns = 3 }) {
  const { items } = useContext(AppContext);
  const data = people || items;

  const columnClass = `row row-cols-1 row-cols-md-${columns} g-4`;

  if (!data || data.length === 0) {
    return <p className="text-muted">Brak osób do wyświetlenia.</p>;
  }

  return (
    <div className={columnClass}>
      {data.map((person) => (
        <div key={person.id} className="col">
          <ProfileCard id={person.id} />
        </div>
      ))}
    </div>
  );
}

export default ProfileGrid;
