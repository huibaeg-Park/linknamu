import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center gap-3 text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={128}
        height={128}
        className="size-32 rounded-full object-cover"
        preload
      />
      <h1 className="text-xl font-bold">{name}</h1>
      <p className="text-sm text-foreground/70">{bio}</p>
    </header>
  );
}
