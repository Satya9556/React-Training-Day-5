import { Suspense, useMemo } from "react";
import UserCards from "./UserCards";

function fetchUsers() {
  return fetch("https://jsonplaceholder.typicode.com/users")
    .then((res) => res.json());
}

function UserGallery() {
  const usersPromise = useMemo(() => fetchUsers(), []);

  return (
    <section>
      <h1 style={{ textAlign: 'center', marginTop: '20px' }}>User Details</h1>

      <Suspense fallback={<p>Loading users...</p>}>
        <UserCards usersPromise={usersPromise} />
      </Suspense>
    </section>
  );
}

export default UserGallery;