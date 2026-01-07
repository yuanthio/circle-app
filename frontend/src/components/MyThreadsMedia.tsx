export default function MyThreadsMedia({ data }: { data: any[] }) {
  const media = data.filter((t) => t.image);

  if (!media.length)
    return <p className="text-zinc-400 text-center py-6">No media yet</p>;

  return (
    <div className="grid grid-cols-3 gap-2 p-4">
      {media.map((item) => (
        <img
          key={item.id}
          src={`http://localhost:3000${item.image}`}
          className="w-full h-48 object-cover rounded-md"
        />
      ))}
    </div>
  );
}
