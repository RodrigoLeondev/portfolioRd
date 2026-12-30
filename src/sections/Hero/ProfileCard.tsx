interface ProfileCardProps {
  name: string;
  role: string;
  location: string;
  photo: {
    src: string;
    alt: string;
  };
}

function ProfileCard({ name, role, location, photo }: ProfileCardProps) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-xl p-4 text-center sm:flex-row sm:p-6 sm:text-left">
      <div className="flex size-32 shrink-0 items-center justify-center rounded-full border border-border bg-linear-135 from-accent to-accent-2 p-0.5 sm:size-40">
        <img src={photo.src} alt={photo.alt} className="h-full w-full rounded-full object-cover" />
      </div>
      <div>
        <h2 className="text-xl font-bold text-accent">{name}</h2>
        <p className="text-muted">{role}</p>
        <p className="text-sm text-muted">{location}</p>
      </div>
    </div>
  );
}

export default ProfileCard;
