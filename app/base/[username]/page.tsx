export default async function ProfilePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Profile Page</h1>
      <p>
        Username: <b>{username}</b>
      </p>
    </div>
  );
}

    

