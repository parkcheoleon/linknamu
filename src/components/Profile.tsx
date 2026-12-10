type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function Profile({ name, bio, image }: Props) {
  return (
    <section className="mt-6 flex flex-col items-center text-center">
      <div className="h-36 w-36 overflow-hidden rounded-full bg-stone-300 ring-4 ring-white shadow-md dark:bg-stone-700 dark:ring-stone-800">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={`${name} 프로필 사진`} className="h-full w-full object-cover" />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-5xl font-semibold text-stone-600 dark:text-stone-300">
            {name.slice(0, 1)}
          </span>
        )}
      </div>

      <h1 className="mt-5 text-base font-medium text-stone-600 dark:text-stone-400">{name}</h1>
      <p className="mt-2 text-2xl font-bold uppercase tracking-widest">{bio}</p>
    </section>
  );
}
